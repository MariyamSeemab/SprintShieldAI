"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Database, Upload, Trash2, Eye, Download, ArrowLeft, RefreshCw, CheckCircle, XCircle, Clock } from "lucide-react";
import { GradientBackground } from "@/components/shared/GradientBackground";
import { GlassCard } from "@/components/shared/GlassCard";
import { LoadingShimmer } from "@/components/shared/LoadingShimmer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { UploadedDataset } from "@/types";

export default function DataManagementPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [datasets, setDatasets] = useState<UploadedDataset[]>([]);
  const [selectedDataset, setSelectedDataset] = useState<UploadedDataset | null>(null);
  const [showUploadDialog, setShowUploadDialog] = useState(false);
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [datasetType, setDatasetType] = useState<string>('custom');

  useEffect(() => {
    // Check authentication
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    
    fetchDatasets();
  }, [router]);

  const fetchDatasets = async () => {
    try {
      const response = await fetch('/api/data-upload');
      const result = await response.json();
      
      if (result.success) {
        setDatasets(result.datasets);
      }
    } catch (error) {
      console.error('Error fetching datasets:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async () => {
    if (!uploadFile) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', uploadFile);
    formData.append('type', datasetType);
    formData.append('uploadedBy', localStorage.getItem('userEmail') || 'anonymous');

    try {
      const response = await fetch('/api/data-upload', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();
      
      if (result.success) {
        alert(`✅ ${result.message}`);
        setShowUploadDialog(false);
        setUploadFile(null);
        fetchDatasets();
      } else {
        alert(`❌ Upload failed: ${result.message}`);
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert('❌ Failed to upload file');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (datasetId: string) => {
    if (!confirm('Are you sure you want to delete this dataset?')) return;

    try {
      const response = await fetch(`/api/data-upload?id=${datasetId}`, {
        method: 'DELETE',
      });

      const result = await response.json();
      
      if (result.success) {
        alert('✅ Dataset deleted successfully');
        fetchDatasets();
      }
    } catch (error) {
      console.error('Delete error:', error);
      alert('❌ Failed to delete dataset');
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ready':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'processing':
        return <Clock className="w-5 h-5 text-yellow-400 animate-pulse" />;
      case 'error':
        return <XCircle className="w-5 h-5 text-red-400" />;
      default:
        return <Database className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ready':
        return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'processing':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      case 'error':
        return 'bg-red-500/20 text-red-300 border-red-500/30';
      default:
        return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
    }
  };

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      sprint: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
      team: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
      tasks: 'bg-green-500/20 text-green-300 border-green-500/30',
      risks: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
      custom: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
    };
    return colors[type] || colors.custom;
  };

  if (loading) {
    return (
      <div className="relative min-h-screen overflow-hidden bg-[#0a0a0f]">
        <GradientBackground />
        <div className="relative z-10 container mx-auto px-6 py-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <LoadingShimmer key={i} className="h-64" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0a0a0f]">
      <GradientBackground />
      
      <div className="relative z-10 container mx-auto px-6 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-start mb-8"
        >
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent mb-2">
              Data Management
            </h1>
            <p className="text-gray-400">Manage your uploaded datasets and AI training data</p>
          </div>
          <div className="flex gap-3">
            <Button
              onClick={() => router.push('/dashboard')}
              variant="outline"
              className="border-cyan-500/30 text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
            <Button
              onClick={() => setShowUploadDialog(true)}
              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
            >
              <Upload className="w-4 h-4 mr-2" />
              Upload Dataset
            </Button>
            <Button
              onClick={fetchDatasets}
              variant="outline"
              className="border-blue-500/30 text-blue-400 hover:bg-blue-500/10"
            >
              <RefreshCw className="w-4 h-4" />
            </Button>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid md:grid-cols-4 gap-4 mb-8"
        >
          <GlassCard className="p-6">
            <div className="flex items-center gap-3">
              <Database className="w-8 h-8 text-blue-400" />
              <div>
                <div className="text-sm text-gray-400">Total Datasets</div>
                <div className="text-2xl font-bold text-white">{datasets.length}</div>
              </div>
            </div>
          </GlassCard>
          <GlassCard className="p-6">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-8 h-8 text-green-400" />
              <div>
                <div className="text-sm text-gray-400">Ready</div>
                <div className="text-2xl font-bold text-white">
                  {datasets.filter(d => d.status === 'ready').length}
                </div>
              </div>
            </div>
          </GlassCard>
          <GlassCard className="p-6">
            <div className="flex items-center gap-3">
              <Clock className="w-8 h-8 text-yellow-400" />
              <div>
                <div className="text-sm text-gray-400">Processing</div>
                <div className="text-2xl font-bold text-white">
                  {datasets.filter(d => d.status === 'processing').length}
                </div>
              </div>
            </div>
          </GlassCard>
          <GlassCard className="p-6">
            <div className="flex items-center gap-3">
              <Database className="w-8 h-8 text-purple-400" />
              <div>
                <div className="text-sm text-gray-400">Total Records</div>
                <div className="text-2xl font-bold text-white">
                  {datasets.reduce((sum, d) => sum + d.recordCount, 0)}
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Datasets Grid */}
        {datasets.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <GlassCard className="p-12 text-center">
              <Database className="w-16 h-16 mx-auto mb-4 text-gray-600" />
              <h3 className="text-xl font-semibold text-white mb-2">No Datasets Yet</h3>
              <p className="text-gray-400 mb-6">Upload your first dataset to enhance AI recommendations</p>
              <Button
                onClick={() => setShowUploadDialog(true)}
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
              >
                <Upload className="w-4 h-4 mr-2" />
                Upload Dataset
              </Button>
            </GlassCard>
          </motion.div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {datasets.map((dataset, index) => (
              <motion.div
                key={dataset.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard className="p-6 h-full">
                  <div className="flex items-start justify-between mb-4">
                    {getStatusIcon(dataset.status)}
                    <div className="flex gap-2">
                      <Badge className={getStatusColor(dataset.status)}>
                        {dataset.status}
                      </Badge>
                      <Badge className={getTypeColor(dataset.type)}>
                        {dataset.type}
                      </Badge>
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold text-white mb-2 truncate" title={dataset.name}>
                    {dataset.name}
                  </h3>

                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex justify-between text-gray-400">
                      <span>Records:</span>
                      <span className="text-white font-semibold">{dataset.recordCount}</span>
                    </div>
                    <div className="flex justify-between text-gray-400">
                      <span>Size:</span>
                      <span className="text-white font-semibold">
                        {(dataset.fileSize / 1024).toFixed(2)} KB
                      </span>
                    </div>
                    <div className="flex justify-between text-gray-400">
                      <span>Uploaded:</span>
                      <span className="text-white font-semibold">
                        {new Date(dataset.uploadedAt).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex justify-between text-gray-400">
                      <span>By:</span>
                      <span className="text-white font-semibold truncate max-w-[150px]" title={dataset.uploadedBy}>
                        {dataset.uploadedBy}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      onClick={() => setSelectedDataset(dataset)}
                      variant="outline"
                      size="sm"
                      className="flex-1 border-blue-500/30 text-blue-300 hover:bg-blue-500/10"
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      View
                    </Button>
                    <Button
                      onClick={() => handleDelete(dataset.id)}
                      variant="outline"
                      size="sm"
                      className="border-red-500/30 text-red-300 hover:bg-red-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Upload Dialog */}
      <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
        <DialogContent className="sm:max-w-md bg-gray-900/95 border-gray-700">
          <DialogHeader>
            <DialogTitle className="text-white flex items-center gap-2">
              <Upload className="w-5 h-5 text-green-400" />
              Upload Dataset
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Upload your data to enhance AI recommendations
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Dataset Type</label>
              <select
                value={datasetType}
                onChange={(e) => setDatasetType(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white"
              >
                <option value="custom">Custom</option>
                <option value="sprint">Sprint Data</option>
                <option value="team">Team Data</option>
                <option value="tasks">Task Data</option>
                <option value="risks">Risk Data</option>
              </select>
            </div>

            <div className="border-2 border-dashed border-gray-700 rounded-lg p-6 text-center hover:border-green-500/50 transition-colors">
              <input
                type="file"
                accept=".json,.csv"
                onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <Database className="w-12 h-12 mx-auto mb-3 text-gray-500" />
                <p className="text-sm text-gray-400 mb-1">
                  {uploadFile ? uploadFile.name : 'Click to select file'}
                </p>
                <p className="text-xs text-gray-500">
                  Supports JSON and CSV formats
                </p>
              </label>
            </div>

            {uploadFile && (
              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-3">
                <div className="flex items-center gap-2 text-sm text-green-400">
                  <CheckCircle className="w-4 h-4" />
                  <span>File ready: {uploadFile.name} ({(uploadFile.size / 1024).toFixed(2)} KB)</span>
                </div>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowUploadDialog(false);
                setUploadFile(null);
              }}
              className="border-gray-600 text-gray-400"
            >
              Cancel
            </Button>
            <Button
              onClick={handleUpload}
              disabled={!uploadFile || uploading}
              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
            >
              {uploading ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4 mr-2" />
                  Upload
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Dataset Dialog */}
      <Dialog open={selectedDataset !== null} onOpenChange={(open) => !open && setSelectedDataset(null)}>
        <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto bg-gray-900/95 border-gray-700">
          {selectedDataset && (
            <>
              <DialogHeader>
                <DialogTitle className="text-white text-xl flex items-center gap-2">
                  <Database className="w-5 h-5 text-blue-400" />
                  {selectedDataset.name}
                </DialogTitle>
                <DialogDescription className="text-gray-400">
                  Dataset details and preview
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-3">
                    <div className="text-sm text-gray-400 mb-1">Type</div>
                    <Badge className={getTypeColor(selectedDataset.type)}>
                      {selectedDataset.type}
                    </Badge>
                  </div>
                  <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-3">
                    <div className="text-sm text-gray-400 mb-1">Status</div>
                    <Badge className={getStatusColor(selectedDataset.status)}>
                      {selectedDataset.status}
                    </Badge>
                  </div>
                  <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-3">
                    <div className="text-sm text-gray-400 mb-1">Records</div>
                    <div className="text-lg font-bold text-white">{selectedDataset.recordCount}</div>
                  </div>
                  <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-3">
                    <div className="text-sm text-gray-400 mb-1">File Size</div>
                    <div className="text-lg font-bold text-white">
                      {(selectedDataset.fileSize / 1024).toFixed(2)} KB
                    </div>
                  </div>
                </div>

                {selectedDataset.schema && (
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-2">Schema</h4>
                    <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-3">
                      <div className="space-y-1 text-xs">
                        {selectedDataset.schema.fields.map((field, index) => (
                          <div key={index} className="flex items-center gap-2 text-gray-400">
                            <span className="text-blue-400">{field.name}</span>
                            <span className="text-gray-600">:</span>
                            <span className="text-purple-400">{field.type}</span>
                            {field.required && (
                              <Badge className="text-xs bg-red-500/20 text-red-300">required</Badge>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {selectedDataset.preview && selectedDataset.preview.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-2">Preview (First 5 records)</h4>
                    <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-3 overflow-x-auto">
                      <pre className="text-xs text-gray-300">
                        {JSON.stringify(selectedDataset.preview, null, 2)}
                      </pre>
                    </div>
                  </div>
                )}
              </div>

              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => setSelectedDataset(null)}
                  className="border-gray-600 text-gray-400"
                >
                  Close
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Made with Bob