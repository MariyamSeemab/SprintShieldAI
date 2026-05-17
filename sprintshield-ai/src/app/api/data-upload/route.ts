import { NextResponse } from 'next/server';

// In-memory storage for uploaded datasets (in production, use a database)
const uploadedDatasets: any[] = [];

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const datasetType = formData.get('type') as string;
    const uploadedBy = formData.get('uploadedBy') as string;

    if (!file) {
      return NextResponse.json({
        success: false,
        message: 'No file provided',
      }, { status: 400 });
    }

    // Read file content
    const text = await file.text();
    let data: any[];
    let recordCount = 0;

    // Parse based on file type
    try {
      if (file.name.endsWith('.json')) {
        data = JSON.parse(text);
        recordCount = Array.isArray(data) ? data.length : 1;
      } else if (file.name.endsWith('.csv')) {
        // Simple CSV parsing
        const lines = text.split('\n').filter(line => line.trim());
        const headers = lines[0].split(',').map(h => h.trim());
        data = lines.slice(1).map(line => {
          const values = line.split(',').map(v => v.trim());
          const obj: any = {};
          headers.forEach((header, i) => {
            obj[header] = values[i];
          });
          return obj;
        });
        recordCount = data.length;
      } else {
        return NextResponse.json({
          success: false,
          message: 'Unsupported file format. Please upload JSON or CSV files.',
        }, { status: 400 });
      }
    } catch (parseError) {
      return NextResponse.json({
        success: false,
        message: 'Failed to parse file. Please check the file format.',
        errors: [(parseError as Error).message],
      }, { status: 400 });
    }

    // Validate data structure based on type
    const validationResult = validateDataset(data, datasetType);
    if (!validationResult.valid) {
      return NextResponse.json({
        success: false,
        message: 'Data validation failed',
        errors: validationResult.errors,
      }, { status: 400 });
    }

    // Create dataset record
    const dataset = {
      id: `dataset_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name: file.name,
      type: datasetType,
      uploadedAt: new Date(),
      uploadedBy: uploadedBy || 'anonymous',
      fileSize: file.size,
      recordCount,
      status: 'ready',
      schema: inferSchema(data),
      preview: data.slice(0, 5),
      data: data, // Store full data
    };

    uploadedDatasets.push(dataset);

    return NextResponse.json({
      success: true,
      datasetId: dataset.id,
      message: `Successfully uploaded ${recordCount} records`,
      dataset: {
        id: dataset.id,
        name: dataset.name,
        type: dataset.type,
        recordCount: dataset.recordCount,
        uploadedAt: dataset.uploadedAt,
      },
    });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({
      success: false,
      message: 'Failed to upload file',
      errors: [(error as Error).message],
    }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    success: true,
    datasets: uploadedDatasets.map(ds => ({
      id: ds.id,
      name: ds.name,
      type: ds.type,
      uploadedAt: ds.uploadedAt,
      uploadedBy: ds.uploadedBy,
      fileSize: ds.fileSize,
      recordCount: ds.recordCount,
      status: ds.status,
    })),
  });
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const datasetId = searchParams.get('id');

  const index = uploadedDatasets.findIndex(ds => ds.id === datasetId);
  if (index === -1) {
    return NextResponse.json({
      success: false,
      message: 'Dataset not found',
    }, { status: 404 });
  }

  uploadedDatasets.splice(index, 1);

  return NextResponse.json({
    success: true,
    message: 'Dataset deleted successfully',
  });
}

function validateDataset(data: any[], type: string): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!Array.isArray(data) || data.length === 0) {
    errors.push('Data must be a non-empty array');
    return { valid: false, errors };
  }

  // Type-specific validation
  switch (type) {
    case 'sprint':
      data.forEach((item, index) => {
        if (!item.sprintId && !item.sprint_id && !item.id) {
          errors.push(`Row ${index + 1}: Missing sprint identifier`);
        }
      });
      break;
    case 'team':
      data.forEach((item, index) => {
        if (!item.name && !item.memberName) {
          errors.push(`Row ${index + 1}: Missing team member name`);
        }
      });
      break;
    case 'tasks':
      data.forEach((item, index) => {
        if (!item.title && !item.taskName && !item.name) {
          errors.push(`Row ${index + 1}: Missing task title`);
        }
      });
      break;
  }

  return { valid: errors.length === 0, errors };
}

function inferSchema(data: any[]): any {
  if (data.length === 0) return { fields: [] };

  const sample = data[0];
  const fields = Object.keys(sample).map(key => ({
    name: key,
    type: typeof sample[key],
    required: data.every(item => item[key] !== undefined && item[key] !== null),
  }));

  return { fields };
}

// Export function to get dataset by ID (for use in other APIs)
export function getDatasetById(id: string) {
  return uploadedDatasets.find(ds => ds.id === id);
}

export function getAllDatasets() {
  return uploadedDatasets;
}

// Made with Bob