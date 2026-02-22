const translations = {
    en: {
        dashboard: "Dashboard", users: "Users", pending: "Pending Requests",
        offers: "Offers", commissions: "Commissions", settings: "Settings",
        logout: "Logout", signIn: "Sign In", email: "Email", password: "Password",
        rememberMe: "Remember me", forgotPassword: "Forgot password?",
        noAccount: "Don't have an account?", registerNow: "Register now",
        selectRole: "Select your role", coFounder: "Co-Founder", ceo: "CEO",
        teamLeader: "Team Leader", recruiter: "Recruiter", welcome: "Welcome back",
        totalUsers: "Total Users", pendingRequests: "Pending Requests",
        activeOffers: "Active Offers", totalCommissions: "Total Commissions",
        ceoManagement: "CEO Management", addCEO: "Add CEO", editPermissions: "Edit Permissions",
        deleteCEO: "Delete CEO", activate: "Activate", deactivate: "Deactivate",
        permissions: "Permissions", viewStatistics: "View Statistics",
        manageOffers: "Manage Offers", editCommissions: "Edit Commissions",
        viewUsers: "View Users", approveUsers: "Approve Users",
        userManagement: "User Management", approve: "Approve", reject: "Reject",
        status: "Status", name: "Name", role: "Role", actions: "Actions",
        pending: "Pending", approved: "Approved", rejected: "Rejected",
        offerName: "Offer Name", commission: "Commission", value: "Value",
        save: "Save Changes", cancel: "Cancel", accountSettings: "Account Settings",
        changeEmail: "Change Email", changePassword: "Change Password",
        addAdmin: "Add Secondary Admin", currentPassword: "Current Password",
        newPassword: "New Password", confirmPassword: "Confirm Password",
        loginSuccess: "Login successful!", loginError: "Invalid credentials",
        approvalPending: "Your account is pending approval",
        approvalSuccess: "User approved successfully", rejectionSuccess: "User rejected",
        saveSuccess: "Changes saved successfully", founderCode: "Founder Access Code",
        teamLeaderCode: "Team Leader Code", enterCode: "Enter access code",
        search: "Search...", filter: "Filter", export: "Export",
        loading: "Loading...", error: "Error", success: "Success",
        warning: "Warning", confirm: "Confirm", close: "Close"
    },
    ar: {
        dashboard: "لوحة التحكم", users: "المستخدمين", pending: "طلبات معلقة",
        offers: "العروض", commissions: "العمولات", settings: "الإعدادات",
        logout: "تسجيل الخروج", signIn: "تسجيل الدخول", email: "البريد الإلكتروني",
        password: "كلمة المرور", rememberMe: "تذكرني", forgotPassword: "نسيت كلمة المرور؟",
        noAccount: "ليس لديك حساب؟", registerNow: "سجل الآن", selectRole: "اختر دورك",
        coFounder: "المؤسس المشارك", ceo: "المدير التنفيذي", teamLeader: "قائد الفريق",
        recruiter: "المجند", welcome: "أهلاً بعودتك", totalUsers: "إجمالي المستخدمين",
        pendingRequests: "الطلبات المعلقة", activeOffers: "العروض النشطة",
        totalCommissions: "إجمالي العمولات", ceoManagement: "إدارة المديرين التنفيذيين",
        addCEO: "إضافة CEO", editPermissions: "تعديل الصلاحيات", deleteCEO: "حذف CEO",
        activate: "تفعيل", deactivate: "تعطيل", permissions: "الصلاحيات",
        viewStatistics: "عرض الإحصائيات", manageOffers: "إدارة العروض",
        editCommissions: "تعديل العمولات", viewUsers: "عرض المستخدمين",
        approveUsers: "الموافقة على المستخدمين", userManagement: "إدارة المستخدمين",
        approve: "موافقة", reject: "رفض", status: "الحالة", name: "الاسم",
        role: "الدور", actions: "الإجراءات", pending: "معلق", approved: "تمت الموافقة",
        rejected: "مرفوض", offerName: "اسم العرض", commission: "العمولة",
        value: "القيمة", save: "حفظ التغييرات", cancel: "إلغاء",
        accountSettings: "إعدادات الحساب", changeEmail: "تغيير البريد",
        changePassword: "تغيير كلمة المرور", addAdmin: "إضافة مسؤول ثانوي",
        currentPassword: "كلمة المرور الحالية", newPassword: "كلمة المرور الجديدة",
        confirmPassword: "تأكيد كلمة المرور", loginSuccess: "تم تسجيل الدخول بنجاح!",
        loginError: "بيانات غير صحيحة", approvalPending: "حسابك قيد المراجعة",
        approvalSuccess: "تمت الموافقة على المستخدم بنجاح", rejectionSuccess: "تم رفض المستخدم",
        saveSuccess: "تم حفظ التغييرات بنجاح", founderCode: "كود المؤسس",
        teamLeaderCode: "كود قائد الفريق", enterCode: "أدخل كود الوصول",
        search: "بحث...", filter: "تصفية", export: "تصدير",
        loading: "جاري التحميل...", error: "خطأ", success: "نجاح",
        warning: "تحذير", confirm: "تأكيد", close: "إغلاق"
    }
};

const systemData = {
    currentUser: null,
    currentLang: localStorage.getItem('lang') || 'en',
    coFounder: {
        email: "thomasamir244@gmail.com",
        password: "Thomas2024!",
        role: "coFounder",
        name: "Thomas Amir",
        status: "active"
    },
    users: [], ceos: [], teamLeaders: [], recruiters: [], pendingUsers: [],
    offers: [
        { id: 1, name: "Premium Package", commission: 25 },
        { id: 2, name: "Standard Package", commission: 15 },
        { id: 3, name: "Basic Package", commission: 10 }
    ],
    ceoPermissions: {
        viewStatistics: true, manageOffers: false, editCommissions: false,
        viewUsers: true, approveUsers: false
    }
};

function t(key) { return translations[systemData.currentLang][key] || key; }

function toggleLanguage() {
    systemData.currentLang = systemData.currentLang === 'en' ? 'ar' : 'en';
    localStorage.setItem('lang', systemData.currentLang);
    document.documentElement.lang = systemData.currentLang;
    document.documentElement.dir = systemData.currentLang === 'ar' ? 'rtl' : 'ltr';
    location.reload();
}

function login(email, password, role) {
    if (role === 'coFounder') {
        if (email === systemData.coFounder.email && password === systemData.coFounder.password) {
            systemData.currentUser = { ...systemData.coFounder };
            localStorage.setItem('currentUser', JSON.stringify(systemData.currentUser));
            window.location.href = 'pages/cofounder-dashboard.html';
            return true;
        }
    }
    alert('Login functionality requires backend integration');
    return false;
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = '../index.html';
}

window.PeakyScouts = { t, toggleLanguage, login, logout, systemData };
