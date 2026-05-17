# Login & Authentication Guide

## Overview
SprintShield AI features a comprehensive authentication system with multiple test accounts representing different roles and scenarios. Each account provides a unique perspective and use case for the sprint management dashboard.

## Test Accounts

### 1. Admin Account 👑
```
Email: admin@sprintshield.ai
Password: admin123
Role: Admin
```
**Access Level:** Full access to all features  
**Scenario:** Healthy sprint with high team morale  
**Use Case:** Complete system administration and oversight

### 2. Project Manager Account 💼
```
Email: manager@sprintshield.ai
Password: manager123
Role: Project Manager
```
**Access Level:** Team management and reporting  
**Scenario:** Sprint with workload imbalance issues  
**Use Case:** Managing team resources and addressing workload distribution

### 3. Developer Account 💻
```
Email: dev@sprintshield.ai
Password: dev123
Role: Developer
```
**Access Level:** Task tracking and updates  
**Scenario:** Sprint with high-risk blockers  
**Use Case:** Individual contributor view with focus on technical blockers

### 4. Viewer Account 👤
```
Email: viewer@sprintshield.ai
Password: viewer123
Role: Viewer
```
**Access Level:** Read-only access  
**Scenario:** Sprint at risk of failure  
**Use Case:** Stakeholder or observer perspective

## User Flow

### 1. Landing Page (/)
- Visit the homepage at `http://localhost:3000`
- Click the **"Get Started Free"** button
- You will be redirected to the login page

### 2. Login Page (/login)
The redesigned login page features:
- **Two-column layout** for better organization
- **Left side:** Login form with email/password inputs
- **Right side:** Interactive test account cards
- **Click any account card** to auto-fill credentials
- **Visual feedback** when an account is selected
- **Role-specific icons and colors** for easy identification
- **Scenario descriptions** for each account
- **Show/hide password toggle**
- **Form validation and error handling**

#### Quick Login Steps
1. Click on any test account card on the right
2. Credentials will auto-fill in the form
3. Click "Sign In" button
4. You'll be redirected to the dashboard with role-specific view

### 3. Dashboard (/dashboard)
After successful login, the dashboard displays:
- **Role badge** next to the dashboard title
- **Current scenario** description
- **Logged-in user email**
- Real-time sprint health metrics
- Risk predictions
- Team workload analysis
- AI recommendations

#### Dashboard Features by Role

**Admin:**
- Full access to all features
- Can view and modify all settings
- Complete team oversight

**Project Manager:**
- Focus on team management
- Workload balancing tools
- Resource allocation insights

**Developer:**
- Task-focused view
- Blocker identification
- Technical risk alerts

**Viewer:**
- Read-only dashboard access
- High-level overview
- No modification capabilities

#### Dashboard Navigation
The dashboard header includes:
- **Role Badge:** Shows current user role with color coding
- **Scenario Info:** Displays the current sprint scenario
- **User Email:** Shows logged-in account
- **Back to Home:** Returns to the landing page
- **Refresh:** Reloads all dashboard data
- **Logout:** Clears session and returns to home

## Role-Based Features

### Color Coding
Each role has a unique color scheme:
- **Admin:** Purple/Pink gradient
- **Project Manager:** Blue/Cyan gradient
- **Developer:** Green/Emerald gradient
- **Viewer:** Orange/Red gradient

### Scenario-Based Data
Each account shows different sprint scenarios:
- **Healthy Sprint:** Low risk, high morale, on track
- **Workload Issues:** Team capacity concerns, burnout risk
- **High-Risk Blockers:** Technical impediments, delivery risk
- **At-Risk Sprint:** Multiple issues, failure probability

## Authentication Features

### Protected Routes
- Dashboard requires authentication
- Automatic redirect to login if not authenticated
- Session validation on page load

### Session Management
- Authentication state stored in `localStorage`
- User role and email persisted
- Current scenario saved
- Session persists across page refreshes
- Logout clears all session data

### Security Notes
⚠️ **Important:** This is a demo implementation for development purposes only.

**Current Implementation:**
- Client-side authentication
- localStorage for session management
- No encryption or token validation
- Suitable for demos and development only

**Production Requirements:**
- Server-side authentication
- Secure token management (JWT, OAuth)
- httpOnly cookies
- CSRF protection
- Password hashing (bcrypt, argon2)
- Rate limiting
- 2FA/MFA support
- Session timeout
- Audit logging
- Role-based access control (RBAC)

## Testing Different Scenarios

### Test Flow 1: Admin Experience
1. Login as admin@sprintshield.ai
2. View healthy sprint metrics
3. Explore all features with full access
4. Test administrative functions

### Test Flow 2: Manager Workload Issues
1. Login as manager@sprintshield.ai
2. Notice workload imbalance warnings
3. Review team capacity metrics
4. Check resource allocation recommendations

### Test Flow 3: Developer Blockers
1. Login as dev@sprintshield.ai
2. See high-risk blocker alerts
3. Review technical impediments
4. Check task-specific recommendations

### Test Flow 4: Viewer Perspective
1. Login as viewer@sprintshield.ai
2. View at-risk sprint status
3. Observe read-only limitations
4. Monitor overall sprint health

## Design Features

### Login Page Improvements
✅ **Modern Two-Column Layout**
- Form on left, accounts on right
- Better space utilization
- Improved visual hierarchy

✅ **Interactive Account Cards**
- Click to auto-fill credentials
- Visual selection feedback
- Role-specific icons and colors
- Scenario descriptions included

✅ **Enhanced UX**
- Smooth animations
- Hover effects
- Loading states
- Error handling
- Password visibility toggle

✅ **Glassmorphism Design**
- Consistent with app theme
- Backdrop blur effects
- Gradient accents
- Modern aesthetic

## Development Notes

### Files Modified/Created
1. **Modified:** `src/app/login/page.tsx` - Complete redesign with multiple accounts
2. **Modified:** `src/app/dashboard/page.tsx` - Added role-based display
3. **Modified:** `src/app/page.tsx` - Updated navigation flow
4. **Updated:** `LOGIN_GUIDE.md` - Comprehensive documentation

### Key Features Implemented
- ✅ Multiple test accounts (4 roles)
- ✅ Role-based scenarios
- ✅ Improved login page design
- ✅ Two-column layout
- ✅ Interactive account cards
- ✅ Auto-fill credentials
- ✅ Role badges on dashboard
- ✅ Scenario display
- ✅ User info display
- ✅ Color-coded roles
- ✅ Enhanced animations
- ✅ Better error handling

## Quick Reference

### All Test Credentials
| Role | Email | Password | Scenario |
|------|-------|----------|----------|
| Admin | admin@sprintshield.ai | admin123 | Healthy sprint |
| Manager | manager@sprintshield.ai | manager123 | Workload issues |
| Developer | dev@sprintshield.ai | dev123 | High-risk blockers |
| Viewer | viewer@sprintshield.ai | viewer123 | At-risk sprint |

## Troubleshooting

### Login Issues
- Ensure you're using the exact email and password
- Check for typos in credentials
- Try clicking the account card to auto-fill
- Clear browser cache if issues persist

### Dashboard Not Loading
- Verify you're logged in
- Check browser console for errors
- Try refreshing the page
- Logout and login again

### Role Not Displaying
- Ensure you logged in with a valid test account
- Check localStorage in browser DevTools
- Logout and login again to reset session

## Next Steps for Production

### Authentication Enhancements
1. Implement OAuth 2.0 / OpenID Connect
2. Add social login (Google, GitHub, Microsoft)
3. Implement JWT with refresh tokens
4. Add email verification
5. Password reset functionality
6. 2FA/MFA support

### Security Improvements
1. Server-side session management
2. Secure cookie handling
3. CSRF token implementation
4. Rate limiting on login attempts
5. Account lockout after failed attempts
6. Password strength requirements
7. Security headers (CSP, HSTS, etc.)

### User Management
1. User registration flow
2. Profile management
3. Role assignment interface
4. Permission management
5. Audit logging
6. Activity tracking

## Support

For issues or questions:
- Main README: `README.md`
- Usage Guide: `USAGE_GUIDE.md`
- Architecture: `ARCHITECTURE.md`
- Component Specs: `COMPONENT_SPECS.md`

---

**Quick Start:** Click any account card on the login page to instantly try SprintShield AI! 🚀

**Recommended:** Start with the Admin account to explore all features, then try other roles to see different perspectives.