export default function complexDashboardLayout({
    children,
    users,
    revenue,
    notifications,
    login
}:{
    children: React.ReactNode;
    users: React.ReactNode;
    revenue: React.ReactNode;
    notifications: React.ReactNode;
    login: React.ReactNode;
}){
    const isLoggedIn=false;
    return isLoggedIn ?(
        <div>
            <div>{children}</div>
            <div style={{display:'flex', gap:'20px'}}>
                <div style={{display:'flex', flexDirection:'column', flex:1, gap:'20px'}}>
                    <div>{users}</div>
                    <div>{revenue}</div>
                </div>
                <div style={{flex:1}}>{notifications}</div>
            </div>
        </div>
    ):(
        login
    );
}