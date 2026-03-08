// import React, { useEffect, useState, useMemo } from 'react';
// import { Provider, useSelector, useDispatch } from 'react-redux';
// import { configureStore, createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// // Xato: import { Battery } from '@mui/icons-material';
// // To'g'ri:
// import { BatteryStd as Battery } from '@mui/icons-material'; 
// // yoki
// import BatteryFullIcon from '@mui/icons-material/BatteryFull';
// import axios from 'axios';
// import {
//   Container, Typography, Button, Grid, Box, CircularProgress, Alert, Paper,
//   Fab, Chip, Card, CardContent, CardMedia, IconButton, Dialog, DialogTitle,
//   DialogContent, DialogActions, TextField, InputAdornment, Avatar, ThemeProvider,
//   createTheme, CssBaseline, Divider, Tooltip, Snackbar, AppBar, Toolbar,
//   LinearProgress, Stack, Pagination, Fade, Zoom, Grow, FormControl,
//   InputLabel, Select, MenuItem, CardActions, Collapse, List, ListItem,
//   ListItemIcon, ListItemText, Drawer, Badge, Menu, Table, TableBody, TableCell,
//   TableContainer, TableHead, TableRow, TablePagination, Tabs, Tab, Switch,
//   FormControlLabel, Stepper, Step, StepLabel, Rating, Slider, Autocomplete,
// } from '@mui/material';
// import {
//   Add, Refresh, People, Delete, Edit, Email, Phone, LocationOn, Search,
//   PersonAdd, Save, Close, ExpandMore, CheckCircle, Error as ErrorIcon,
//   Login, Logout, Lock, Visibility, VisibilityOff, Notifications,
//   Person, TrendingUp, TrendingDown, Block, SupervisorAccount, Cake,
//   Dashboard as DashboardIcon, Settings, Menu as MenuIcon, Business,
//   VerifiedUser, Group, FilterList, Sort, AccountCircle, Security,
//   Help, Info, Brightness4, Brightness7, Language, MoreVert, Star,
//   Assessment, Folder, Description, CloudUpload, GetApp, Print,
//   Share, Favorite, BookmarkBorder, Bookmark, Timeline, PieChart,
//   BarChart, DonutLarge, ShowChart, BubbleChart, Category, Label,
//   LocalOffer, Loyalty, CardGiftcard, ShoppingCart, AttachMoney,
//   TrendingFlat, ThumbUp, ThumbDown, Comment, Visibility as VisibilityIcon,
//   Schedule, CalendarToday, Event, Timer, AccessTime, History,
//   School, Work, Home, Business as BusinessIcon, Store, ShoppingBag,
//   Storefront, Build, Computer, Phone as PhoneIcon, Tablet, Watch,
//   Tv, Headset, Keyboard, Mouse, Memory, Storage, Router, Wifi,
//   Bluetooth, Nfc, Usb, Power, Battery, BatteryCharging, SignalWifi,
// } from '@mui/icons-material';

// // ============================================
// // ANIMATED COUNTER
// // ============================================
// const AnimatedCounter = ({ target, duration = 2000, prefix = '', suffix = '' }) => {
//   const [count, setCount] = useState(0);
//   useEffect(() => {
//     let startTime = null;
//     const animate = (currentTime) => {
//       if (!startTime) startTime = currentTime;
//       const progress = Math.min((currentTime - startTime) / duration, 1);
//       const easeOutQuart = 1 - Math.pow(1 - progress, 4);
//       setCount(Math.floor(easeOutQuart * target));
//       if (progress < 1) requestAnimationFrame(animate);
//     };
//     requestAnimationFrame(animate);
//   }, [target, duration]);
//   return <>{prefix}{count}{suffix}</>;
// };

// // ============================================
// // REDUX - API
// // ============================================
// const fetchUsers = createAsyncThunk('users/fetch', async (_, { rejectWithValue }) => {
//   try {
//     const response = await axios.get('https://randomuser.me/api/?results=60');
//     return response.data.results.map(user => ({
//       id: user.login.uuid,
//       firstName: user.name.first,
//       lastName: user.name.last,
//       email: user.email,
//       phone: user.phone,
//       avatar: user.picture.large,
//       location: `${user.location.city}, ${user.location.country}`,
//       age: user.dob.age,
//       gender: user.gender,
//       registered: new Date(user.registered.date).toLocaleDateString('uz-UZ'),
//       username: user.login.username,
//       status: Math.random() > 0.3 ? 'active' : 'inactive',
//       role: Math.random() > 0.85 ? 'admin' : 'user',
//       department: ['IT', 'HR', 'Sales', 'Marketing', 'Finance'][Math.floor(Math.random() * 5)],
//       salary: Math.floor(Math.random() * 5000000) + 3000000,
//       rating: Math.floor(Math.random() * 5) + 1,
//     }));
//   } catch (error) {
//     return rejectWithValue('API xatosi');
//   }
// });

// const loginUser = createAsyncThunk('auth/login', async ({ email, password }) => {
//   await new Promise(resolve => setTimeout(resolve, 1500));
//   const user = {
//     id: Date.now().toString(),
//     email,
//     name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
//     role: email.includes('admin') ? 'admin' : 'user',
//     avatar: `https://ui-avatars.com/api/?name=${email.split('@')[0]}&background=000000&color=ffffff&size=200&bold=true`,
//     joinDate: new Date().toLocaleDateString('uz-UZ'),
//   };
//   localStorage.setItem('user', JSON.stringify(user));
//   localStorage.setItem('isAuth', 'true');
//   return user;
// });

// // ============================================
// // AUTH SLICE
// // ============================================
// const authSlice = createSlice({
//   name: 'auth',
//   initialState: { user: null, isAuth: false, loading: false, error: null },
//   reducers: {
//     logout: (state) => {
//       state.user = null;
//       state.isAuth = false;
//       localStorage.clear();
//     },
//     checkAuth: (state) => {
//       const savedUser = localStorage.getItem('user');
//       const isAuth = localStorage.getItem('isAuth');
//       if (savedUser && isAuth === 'true') {
//         state.user = JSON.parse(savedUser);
//         state.isAuth = true;
//       }
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(loginUser.pending, (state) => { state.loading = true; state.error = null; })
//       .addCase(loginUser.fulfilled, (state, action) => {
//         state.loading = false;
//         state.user = action.payload;
//         state.isAuth = true;
//       })
//       .addCase(loginUser.rejected, (state) => {
//         state.loading = false;
//         state.error = 'Login xatosi';
//       });
//   },
// });

// // ============================================
// // USER SLICE
// // ============================================
// const userSlice = createSlice({
//   name: 'users',
//   initialState: {
//     users: [],
//     filtered: [],
//     loading: false,
//     search: '',
//     filter: 'all',
//     sort: 'name',
//     page: 0,
//     perPage: 12,
//     snack: { open: false, msg: '', severity: 'success' },
//     stats: { 
//       total: 0, active: 0, inactive: 0, admins: 0, users: 0, 
//       male: 0, female: 0, departments: {} 
//     },
//   },
//   reducers: {
//     setSearch: (state, action) => {
//       state.search = action.payload;
//       userSlice.caseReducers.applyFilters(state);
//     },
//     setFilter: (state, action) => {
//       state.filter = action.payload;
//       userSlice.caseReducers.applyFilters(state);
//     },
//     setSort: (state, action) => {
//       state.sort = action.payload;
//       userSlice.caseReducers.applyFilters(state);
//     },
//     setPage: (state, action) => { state.page = action.payload; },
//     applyFilters: (state) => {
//       let result = [...state.users];
//       if (state.search) {
//         const q = state.search.toLowerCase();
//         result = result.filter(u => 
//           u.firstName.toLowerCase().includes(q) ||
//           u.lastName.toLowerCase().includes(q) ||
//           u.email.toLowerCase().includes(q) ||
//           u.username.toLowerCase().includes(q)
//         );
//       }
//       if (state.filter !== 'all') {
//         result = result.filter(u => {
//           if (state.filter === 'active') return u.status === 'active';
//           if (state.filter === 'inactive') return u.status === 'inactive';
//           if (state.filter === 'admin') return u.role === 'admin';
//           if (state.filter === 'user') return u.role === 'user';
//           if (state.filter === 'male') return u.gender === 'male';
//           if (state.filter === 'female') return u.gender === 'female';
//           return true;
//         });
//       }
//       if (state.sort === 'name') {
//         result.sort((a, b) => a.firstName.localeCompare(b.firstName));
//       } else if (state.sort === 'age') {
//         result.sort((a, b) => a.age - b.age);
//       } else if (state.sort === 'salary') {
//         result.sort((a, b) => b.salary - a.salary);
//       }
//       state.filtered = result;
//       state.page = 0;
//     },
//     addUser: (state, action) => {
//       const newUser = {
//         id: Date.now().toString(),
//         ...action.payload,
//         registered: new Date().toLocaleDateString('uz-UZ'),
//         username: action.payload.email.split('@')[0],
//         status: 'active',
//         role: 'user',
//         department: 'IT',
//         salary: 5000000,
//         rating: 5,
//       };
//       state.users.unshift(newUser);
//       userSlice.caseReducers.applyFilters(state);
//       userSlice.caseReducers.calcStats(state);
//       localStorage.setItem('users', JSON.stringify(state.users));
//       state.snack = { open: true, msg: '✅ Foydalanuvchi qo\'shildi!', severity: 'success' };
//     },
//     updateUser: (state, action) => {
//       const idx = state.users.findIndex(u => u.id === action.payload.id);
//       if (idx !== -1) {
//         state.users[idx] = { ...state.users[idx], ...action.payload };
//         userSlice.caseReducers.applyFilters(state);
//         localStorage.setItem('users', JSON.stringify(state.users));
//         state.snack = { open: true, msg: '✅ Yangilandi!', severity: 'success' };
//       }
//     },
//     deleteUser: (state, action) => {
//       state.users = state.users.filter(u => u.id !== action.payload);
//       userSlice.caseReducers.applyFilters(state);
//       userSlice.caseReducers.calcStats(state);
//       localStorage.setItem('users', JSON.stringify(state.users));
//       state.snack = { open: true, msg: '🗑️ O\'chirildi!', severity: 'warning' };
//     },
//     closeSnack: (state) => { state.snack.open = false; },
//     calcStats: (state) => {
//       state.stats.total = state.users.length;
//       state.stats.active = state.users.filter(u => u.status === 'active').length;
//       state.stats.inactive = state.users.filter(u => u.status === 'inactive').length;
//       state.stats.admins = state.users.filter(u => u.role === 'admin').length;
//       state.stats.users = state.users.filter(u => u.role === 'user').length;
//       state.stats.male = state.users.filter(u => u.gender === 'male').length;
//       state.stats.female = state.users.filter(u => u.gender === 'female').length;
      
//       const depts = {};
//       state.users.forEach(u => {
//         if (u.department) {
//           depts[u.department] = (depts[u.department] || 0) + 1;
//         }
//       });
//       state.stats.departments = depts;
//     },
//     loadStorage: (state) => {
//       const saved = localStorage.getItem('users');
//       if (saved) {
//         state.users = JSON.parse(saved);
//         userSlice.caseReducers.applyFilters(state);
//         userSlice.caseReducers.calcStats(state);
//       }
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchUsers.pending, (state) => { state.loading = true; })
//       .addCase(fetchUsers.fulfilled, (state, action) => {
//         state.loading = false;
//         state.users = action.payload;
//         userSlice.caseReducers.applyFilters(state);
//         userSlice.caseReducers.calcStats(state);
//         localStorage.setItem('users', JSON.stringify(action.payload));
//         state.snack = { open: true, msg: `🎉 ${action.payload.length} ta yuklandi!`, severity: 'success' };
//       })
//       .addCase(fetchUsers.rejected, (state) => {
//         state.loading = false;
//         state.snack = { open: true, msg: '❌ Xatolik!', severity: 'error' };
//       });
//   },
// });

// // ============================================
// // APP SLICE - Bo'limlarni boshqarish
// // ============================================
// const appSlice = createSlice({
//   name: 'app',
//   initialState: {
//     currentPage: 'dashboard',
//     drawerOpen: true,
//     theme: 'light',
//   },
//   reducers: {
//     setPage: (state, action) => {
//       state.currentPage = action.payload;
//     },
//     toggleDrawer: (state) => {
//       state.drawerOpen = !state.drawerOpen;
//     },
//     toggleTheme: (state) => {
//       state.theme = state.theme === 'light' ? 'dark' : 'light';
//     },
//   },
// });

// const { checkAuth, logout } = authSlice.actions;
// const { setSearch, setFilter, setSort, setPage, addUser, updateUser, deleteUser, closeSnack, loadStorage } = userSlice.actions;
// const { setPage: setCurrentPage, toggleDrawer, toggleTheme } = appSlice.actions;

// // ============================================
// // STORE
// // ============================================
// const store = configureStore({
//   reducer: { 
//     auth: authSlice.reducer, 
//     users: userSlice.reducer,
//     app: appSlice.reducer,
//   },
// });

// // ============================================
// // THEME
// // ============================================
// const theme = createTheme({
//   palette: {
//     mode: 'light',
//     primary: { main: '#000000', contrastText: '#ffffff' },
//     secondary: { main: '#ffffff', contrastText: '#000000' },
//     background: { default: '#f5f5f5', paper: '#ffffff' },
//     text: { primary: '#000000', secondary: '#666666' },
//     success: { main: '#2e7d32' },
//     error: { main: '#d32f2f' },
//     warning: { main: '#ed6c02' },
//     info: { main: '#0288d1' },
//   },
//   typography: {
//     fontFamily: '"Inter", "Roboto", sans-serif',
//     h3: { fontWeight: 800, letterSpacing: '-0.02em' },
//     h4: { fontWeight: 700 },
//     h6: { fontWeight: 600 },
//     button: { textTransform: 'none', fontWeight: 600 },
//   },
//   shape: { borderRadius: 12 },
//   components: {
//     MuiButton: {
//       styleOverrides: {
//         root: { borderRadius: 10, padding: '10px 24px' },
//         contained: {
//           background: 'linear-gradient(135deg, #000000 0%, #2c2c2c 100%)',
//           '&:hover': { 
//             background: 'linear-gradient(135deg, #1a1a1a 0%, #3d3d3d 100%)',
//             transform: 'translateY(-2px)',
//           },
//         },
//       },
//     },
//     MuiCard: {
//       styleOverrides: { 
//         root: { 
//           borderRadius: 16, 
//           border: '1px solid #e0e0e0',
//           boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
//         } 
//       },
//     },
//   },
// });

// // ============================================
// // LOGIN PAGE
// // ============================================
// const LoginPage = () => {
//   const dispatch = useDispatch();
//   const { loading, error } = useSelector(s => s.auth);
//   const [form, setForm] = useState({ email: '', password: '' });
//   const [show, setShow] = useState(false);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (form.email && form.password) dispatch(loginUser(form));
//   };

//   return (
//     <Box sx={{
//       minHeight: '100vh',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       background: 'linear-gradient(135deg, #000000 0%, #2c2c2c 100%)',
//       position: 'relative',
//       '&::before': {
//         content: '""',
//         position: 'absolute',
//         top: 0,
//         left: 0,
//         right: 0,
//         bottom: 0,
//         background: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.05) 0%, transparent 50%)',
//       },
//     }}>
//       <Container maxWidth="sm">
//         <Zoom in timeout={600}>
//           <Paper elevation={24} sx={{ p: 6, background: 'linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%)' }}>
//             <Box sx={{ textAlign: 'center', mb: 4 }}>
//               <Avatar sx={{ width: 100, height: 100, mx: 'auto', mb: 3, bgcolor: '#000' }}>
//                 <Lock sx={{ fontSize: 50 }} />
//               </Avatar>
//               <Typography variant="h3" sx={{ mb: 1 }}>User Manager Pro</Typography>
//               <Typography variant="h6" color="text.secondary">Professional Dashboard System</Typography>
//             </Box>

//             {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

//             <Box component="form" onSubmit={handleSubmit}>
//               <TextField fullWidth label="Email" value={form.email}
//                 onChange={(e) => setForm({ ...form, email: e.target.value })} margin="normal"
//                 InputProps={{ startAdornment: <InputAdornment position="start"><Email /></InputAdornment> }} />
              
//               <TextField fullWidth label="Parol" type={show ? 'text' : 'password'} value={form.password}
//                 onChange={(e) => setForm({ ...form, password: e.target.value })} margin="normal"
//                 InputProps={{
//                   startAdornment: <InputAdornment position="start"><Lock /></InputAdornment>,
//                   endAdornment: (
//                     <InputAdornment position="end">
//                       <IconButton onClick={() => setShow(!show)}>
//                         {show ? <VisibilityOff /> : <Visibility />}
//                       </IconButton>
//                     </InputAdornment>
//                   ),
//                 }} />
              
//               <Button type="submit" fullWidth variant="contained" size="large" disabled={loading}
//                 sx={{ mt: 4, py: 1.8 }} startIcon={loading ? <CircularProgress size={24} /> : <Login />}>
//                 {loading ? 'Kirish...' : 'Tizimga Kirish'}
//               </Button>

//               <Divider sx={{ my: 4 }}><Chip label="yoki" size="small" /></Divider>

//               <Stack spacing={2}>
//                 <Button fullWidth variant="outlined" size="large"
//                   onClick={() => dispatch(loginUser({ email: 'demo@example.com', password: 'demo' }))}
//                   startIcon={<Person />}>Demo Akkaunt</Button>
//                 <Button fullWidth variant="outlined" size="large"
//                   onClick={() => dispatch(loginUser({ email: 'admin@example.com', password: 'admin' }))}
//                   startIcon={<VerifiedUser />}>Admin Akkaunt</Button>
//               </Stack>
//             </Box>
//           </Paper>
//         </Zoom>
//       </Container>
//     </Box>
//   );
// };


// // ============================================
// // STAT CARD - ANIMATED
// // ============================================
// const StatCard = ({ title, value, icon, color, trend, subtitle }) => (
//   <Grow in timeout={500}>
//     <Paper sx={{
//       p: 3,
//       height: '100%',
//       background: 'linear-gradient(135deg, #ffffff 0%, #fafafa 100%)',
//       transition: 'all 0.3s',
//       '&:hover': { transform: 'translateY(-8px)', boxShadow: 6 },
//     }}>
//       <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
//         <Box sx={{ p: 2, borderRadius: 3, background: `linear-gradient(135deg, ${color}15 0%, ${color}25 100%)` }}>
//           {React.cloneElement(icon, { sx: { fontSize: 40, color } })}
//         </Box>
//         {trend && (
//           <Chip label={trend} size="small" 
//             icon={trend.startsWith('+') ? <TrendingUp /> : <TrendingDown />}
//             sx={{
//               background: trend.startsWith('+') ? '#e8f5e9' : '#ffebee',
//               color: trend.startsWith('+') ? '#2e7d32' : '#d32f2f',
//             }} />
//         )}
//       </Box>
//       <Typography variant="h3" sx={{ fontWeight: 800, color }}>
//         <AnimatedCounter target={value} duration={2500} />
//       </Typography>
//       <Typography variant="body1" sx={{ fontWeight: 600, mb: 0.5 }}>{title}</Typography>
//       {subtitle && <Typography variant="caption" color="text.secondary">{subtitle}</Typography>}
//     </Paper>
//   </Grow>
// );

// // ============================================
// // NAVBAR
// // ============================================
// const NavBar = ({ onMenuClick }) => {
//   const dispatch = useDispatch();
//   const user = useSelector(s => s.auth.user);
//   const [anchorEl, setAnchorEl] = useState(null);

//   return (
//     <AppBar position="fixed" sx={{ 
//       background: 'linear-gradient(135deg, #000000 0%, #1a1a1a 100%)',
//       boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
//       zIndex: (theme) => theme.zIndex.drawer + 1,
//     }}>
//       <Toolbar sx={{ py: 1 }}>
//         <IconButton color="inherit" edge="start" onClick={onMenuClick} sx={{ mr: 2 }}>
//           <MenuIcon />
//         </IconButton>
        
//         <People sx={{ mr: 2, fontSize: 36 }} />
//         <Box sx={{ flexGrow: 1 }}>
//           <Typography variant="h5" sx={{ fontWeight: 800 }}>User Manager Pro</Typography>
//           <Typography variant="caption" sx={{ opacity: 0.8 }}>Professional System</Typography>
//         </Box>

//         <IconButton color="inherit" sx={{ mr: 1 }}>
//           <Badge badgeContent={5} color="error"><Notifications /></Badge>
//         </IconButton>

//         <Tooltip title="Profil">
//           <IconButton onClick={(e) => setAnchorEl(e.currentTarget)} sx={{ p: 0.5 }}>
//             <Avatar src={user?.avatar} sx={{ width: 44, height: 44, border: '2px solid #fff' }} />
//           </IconButton>
//         </Tooltip>

//         <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
//           <Box sx={{ p: 2, minWidth: 280 }}>
//             <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2, pb: 2, borderBottom: '1px solid #e0e0e0' }}>
//               <Avatar src={user?.avatar} sx={{ width: 64, height: 64 }} />
//               <Box>
//                 <Typography variant="h6" sx={{ fontWeight: 700 }}>{user?.name}</Typography>
//                 <Typography variant="body2" color="text.secondary">{user?.email}</Typography>
//                 <Chip label={user?.role === 'admin' ? '👑 Admin' : '👤 User'} size="small" 
//                   color={user?.role === 'admin' ? 'primary' : 'default'} sx={{ mt: 0.5 }} />
//               </Box>
//             </Box>
//             <List dense>
//               <ListItem button><ListItemIcon><AccountCircle /></ListItemIcon><ListItemText primary="Profil" /></ListItem>
//               <ListItem button><ListItemIcon><Settings /></ListItemIcon><ListItemText primary="Sozlamalar" /></ListItem>
//               <ListItem button><ListItemIcon><Security /></ListItemIcon><ListItemText primary="Xavfsizlik" /></ListItem>
//               <Divider sx={{ my: 1 }} />
//               <ListItem button onClick={() => { setAnchorEl(null); dispatch(logout()); }}>
//                 <ListItemIcon><Logout color="error" /></ListItemIcon>
//                 <ListItemText primary="Chiqish" primaryTypographyProps={{ color: 'error', fontWeight: 600 }} />
//               </ListItem>
//             </List>
//           </Box>
//         </Menu>
//       </Toolbar>
//     </AppBar>
//   );
// };

// // ============================================
// // SIDEBAR WITH PAGES
// // ============================================
// const Sidebar = ({ open, onClose }) => {
//   const dispatch = useDispatch();
//   const currentPage = useSelector(s => s.app.currentPage);

//   const menuItems = [
//     { id: 'dashboard', label: 'Dashboard', icon: <DashboardIcon />, badge: null, color: '#000' },
//     { id: 'users', label: 'Foydalanuvchilar', icon: <People />, badge: 60, color: '#2196f3' },
//     { id: 'groups', label: 'Guruhlar', icon: <Group />, badge: 8, color: '#4caf50' },
//     { id: 'departments', label: 'Bo\'limlar', icon: <Business />, badge: 5, color: '#ff9800' },
//     { id: 'analytics', label: 'Analitika', icon: <Assessment />, badge: null, color: '#9c27b0' },
//     { id: 'reports', label: 'Hisobotlar', icon: <Description />, badge: 12, color: '#f44336' },
//     { id: 'settings', label: 'Sozlamalar', icon: <Settings />, badge: null, color: '#607d8b' },
//     { id: 'help', label: 'Yordam', icon: <Help />, badge: 3, color: '#00bcd4' },
//   ];

//   const drawer = (
//     <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
//       <Box sx={{ p: 3, borderBottom: '1px solid #e0e0e0', background: 'linear-gradient(135deg, #000 0%, #1a1a1a 100%)' }}>
//         <Typography variant="h6" sx={{ fontWeight: 700, color: '#fff', mb: 0.5 }}>📊 Menu</Typography>
//         <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>Tizim bo'limlari</Typography>
//       </Box>
      
//       <List sx={{ px: 2, py: 2, flexGrow: 1, overflowY: 'auto' }}>
//         {menuItems.map((item) => (
//           <ListItem key={item.id} button selected={currentPage === item.id}
//             onClick={() => { dispatch(setCurrentPage(item.id)); onClose && onClose(); }}
//             sx={{
//               borderRadius: 2, mb: 1,
//               '&.Mui-selected': {
//                 bgcolor: item.color, color: '#fff',
//                 '&:hover': { bgcolor: item.color, opacity: 0.9 },
//                 '& .MuiListItemIcon-root': { color: '#fff' },
//               },
//             }}>
//             <ListItemIcon sx={{ minWidth: 40, color: item.color }}>{item.icon}</ListItemIcon>
//             <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: 600 }} />
//             {item.badge && <Chip label={item.badge} size="small" 
//               sx={{ bgcolor: currentPage === item.id ? 'rgba(255,255,255,0.3)' : '#f5f5f5' }} />}
//           </ListItem>
//         ))}
//       </List>

//       <Box sx={{ p: 2, borderTop: '1px solid #e0e0e0' }}>
//         <Paper sx={{ p: 2, bgcolor: '#f5f5f5' }}>
//           <Typography variant="caption" sx={{ fontWeight: 600, display: 'block', mb: 1 }}>
//             💡 Maslahat
//           </Typography>
//           <Typography variant="caption" color="text.secondary">
//             Yangi xususiyatlarni kashf eting
//           </Typography>
//         </Paper>
//       </Box>
//     </Box>
//   );

//   return (
//     <>
//       <Drawer variant="temporary" open={open} onClose={onClose} ModalProps={{ keepMounted: true }}
//         sx={{ display: { xs: 'block', md: 'none' }, '& .MuiDrawer-paper': { width: 280, boxSizing: 'border-box' } }}>
//         {drawer}
//       </Drawer>
//       <Drawer variant="permanent"
//         sx={{ display: { xs: 'none', md: 'block' }, '& .MuiDrawer-paper': { width: 280, boxSizing: 'border-box', top: 64, height: 'calc(100% - 64px)' } }}
//         open>
//         {drawer}
//       </Drawer>
//     </>
//   );
// };

// // ============================================
// // DASHBOARD PAGE
// // ============================================
// const DashboardPage = () => {
//   const stats = useSelector(s => s.users.stats);

//   return (
//     <Box>
//       <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>📊 Dashboard</Typography>
//       <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
//         Tizim statistikasi va umumiy ma'lumotlar
//       </Typography>

//       <Grid container spacing={3} sx={{ mb: 4 }}>
//         <Grid item xs={12} sm={6} md={3}>
//           <StatCard title="Jami Foydalanuvchilar" value={stats.total} icon={<People />} 
//             color="#000000" trend="+12%" subtitle="Tizimda ro'yxatdan o'tganlar" />
//         </Grid>
//         <Grid item xs={12} sm={6} md={3}>
//           <StatCard title="Faol" value={stats.active} icon={<CheckCircle />} 
//             color="#2e7d32" trend="+8%" subtitle="Hozirda faol" />
//         </Grid>
//         <Grid item xs={12} sm={6} md={3}>
//           <StatCard title="Nofaol" value={stats.inactive} icon={<Block />} 
//             color="#d32f2f" trend="-3%" subtitle="Faol emas" />
//         </Grid>
//         <Grid item xs={12} sm={6} md={3}>
//           <StatCard title="Adminlar" value={stats.admins} icon={<SupervisorAccount />} 
//             color="#0288d1" trend="+2" subtitle="Tizim admini" />
//         </Grid>
//       </Grid>

//       <Grid container spacing={3}>
//         <Grid item xs={12} md={8}>
//           <Paper sx={{ p: 3, height: 400 }}>
//             <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>📈 Oxirgi 7 kun</Typography>
//             <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 300 }}>
//               <ShowChart sx={{ fontSize: 200, color: '#e0e0e0' }} />
//             </Box>
//           </Paper>
//         </Grid>
//         <Grid item xs={12} md={4}>
//           <Paper sx={{ p: 3, height: 400 }}>
//             <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>📊 Bo'limlar</Typography>
//             <Stack spacing={2}>
//               {Object.entries(stats.departments).map(([dept, count]) => (
//                 <Box key={dept}>
//                   <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
//                     <Typography variant="body2" sx={{ fontWeight: 600 }}>{dept}</Typography>
//                     <Typography variant="body2" color="text.secondary">{count}</Typography>
//                   </Box>
//                   <LinearProgress variant="determinate" value={(count / stats.total) * 100} 
//                     sx={{ height: 8, borderRadius: 4 }} />
//                 </Box>
//               ))}
//             </Stack>
//           </Paper>
//         </Grid>
//       </Grid>
//     </Box>
//   );
// };

// // ============================================
// // USERS PAGE
// // ============================================
// const UsersPage = () => {
//   const dispatch = useDispatch();
//   const { filtered, loading, search, filter, sort, page, perPage, snack } = useSelector(s => s.users);
//   const [modal, setModal] = useState(false);
//   const [edit, setEdit] = useState(null);

//   useEffect(() => {
//     dispatch(loadStorage());
//     const saved = localStorage.getItem('users');
//     if (!saved || JSON.parse(saved).length === 0) {
//       dispatch(fetchUsers());
//     }
//   }, [dispatch]);

//   const paginated = useMemo(() => {
//     const start = page * perPage;
//     return filtered.slice(start, start + perPage);
//   }, [filtered, page, perPage]);

//   return (
//     <Box>
//       <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>👥 Foydalanuvchilar</Typography>
//       <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
//         Barcha foydalanuvchilarni boshqarish
//       </Typography>

//       <Paper sx={{ p: 3, mb: 3 }}>
//         <Stack spacing={3}>
//           <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
//             <Button variant="contained" startIcon={<Add />} onClick={() => { setEdit(null); setModal(true); }}>
//               Yangi Qo'shish
//             </Button>
//             <Button variant="outlined" startIcon={<Refresh />} onClick={() => dispatch(fetchUsers())} disabled={loading}>
//               {loading ? 'Yuklanmoqda...' : 'Yangilash'}
//             </Button>
//             <Box sx={{ flexGrow: 1 }} />
//             <Chip icon={<People />} label={`${filtered.length} ta`} color="primary" />
//           </Box>

//           <TextField fullWidth placeholder="Qidirish..." value={search}
//             onChange={(e) => dispatch(setSearch(e.target.value))}
//             InputProps={{ startAdornment: <InputAdornment position="start"><Search /></InputAdornment> }} />

//           <Box sx={{ display: 'flex', gap: 2 }}>
//             <FormControl size="medium" sx={{ minWidth: 200 }}>
//               <InputLabel>Filter</InputLabel>
//               <Select value={filter} label="Filter" onChange={(e) => dispatch(setFilter(e.target.value))}>
//                 <MenuItem value="all">Hammasi</MenuItem>
//                 <MenuItem value="active">Faol</MenuItem>
//                 <MenuItem value="inactive">Nofaol</MenuItem>
//                 <MenuItem value="admin">Admin</MenuItem>
//                 <MenuItem value="user">User</MenuItem>
//               </Select>
//             </FormControl>
//             <FormControl size="medium" sx={{ minWidth: 200 }}>
//               <InputLabel>Saralash</InputLabel>
//               <Select value={sort} label="Saralash" onChange={(e) => dispatch(setSort(e.target.value))}>
//                 <MenuItem value="name">Ism</MenuItem>
//                 <MenuItem value="age">Yosh</MenuItem>
//                 <MenuItem value="salary">Maosh</MenuItem>
//               </Select>
//             </FormControl>
//           </Box>
//         </Stack>
//       </Paper>

//       {loading && (
//         <Box sx={{ my: 8 }}>
//           <LinearProgress sx={{ mb: 3, height: 8, borderRadius: 4 }} />
//           <Typography variant="h5" align="center" color="text.secondary">Yuklanmoqda...</Typography>
//         </Box>
//       )}

//       {!loading && filtered.length === 0 && (
//         <Paper sx={{ p: 10, textAlign: 'center' }}>
//           <People sx={{ fontSize: 120, color: 'text.disabled', mb: 3 }} />
//           <Typography variant="h3" gutterBottom>{search ? 'Topilmadi' : "Bo'sh"}</Typography>
//           <Button variant="contained" startIcon={<Add />} onClick={() => { setEdit(null); setModal(true); }} sx={{ mt: 3 }}>
//             Qo'shish
//           </Button>
//         </Paper>
//       )}

//       {!loading && filtered.length > 0 && (
//         <>
//           <TableContainer component={Paper}>
//             <Table>
//               <TableHead sx={{ bgcolor: '#fafafa' }}>
//                 <TableRow>
//                   <TableCell>Avatar</TableCell>
//                   <TableCell>Ism</TableCell>
//                   <TableCell>Email</TableCell>
//                   <TableCell>Telefon</TableCell>
//                   <TableCell>Bo'lim</TableCell>
//                   <TableCell>Status</TableCell>
//                   <TableCell>Rol</TableCell>
//                   <TableCell align="right">Amallar</TableCell>
//                 </TableRow>
//               </TableHead>
//               <TableBody>
//                 {paginated.map(u => (
//                   <TableRow key={u.id} hover>
//                     <TableCell><Avatar src={u.avatar} /></TableCell>
//                     <TableCell>
//                       <Typography variant="body2" sx={{ fontWeight: 600 }}>{u.firstName} {u.lastName}</Typography>
//                       <Typography variant="caption" color="text.secondary">@{u.username}</Typography>
//                     </TableCell>
//                     <TableCell>{u.email}</TableCell>
//                     <TableCell>{u.phone}</TableCell>
//                     <TableCell><Chip label={u.department} size="small" /></TableCell>
//                     <TableCell>
//                       <Chip label={u.status === 'active' ? 'Faol' : 'Nofaol'} size="small" 
//                         color={u.status === 'active' ? 'success' : 'default'} />
//                     </TableCell>
//                     <TableCell><Chip label={u.role === 'admin' ? 'Admin' : 'User'} size="small" 
//                       color={u.role === 'admin' ? 'primary' : 'default'} /></TableCell>
//                     <TableCell align="right">
//                       <IconButton size="small" onClick={() => { setEdit(u); setModal(true); }}><Edit /></IconButton>
//                       <IconButton size="small" color="error" onClick={() => {
//                         if (window.confirm('O\'chirish?')) dispatch(deleteUser(u.id));
//                       }}><Delete /></IconButton>
//                     </TableCell>
//                   </TableRow>
//                 ))}
//               </TableBody>
//             </Table>
//           </TableContainer>

//           <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
//             <Pagination count={Math.ceil(filtered.length / perPage)} page={page + 1}
//               onChange={(e, v) => dispatch(setPage(v - 1))} color="primary" size="large" />
//           </Box>
//         </>
//       )}

//       <UserModal open={modal} onClose={() => setModal(false)} editUser={edit} />

//       <Snackbar open={snack.open} autoHideDuration={4000} onClose={() => dispatch(closeSnack())}
//         anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}>
//         <Alert onClose={() => dispatch(closeSnack())} severity={snack.severity} variant="filled">{snack.msg}</Alert>
//       </Snackbar>
//     </Box>
//   );
// };

// // USER MODAL
// const UserModal = ({ open, onClose, editUser }) => {
//   const dispatch = useDispatch();
//   const [form, setForm] = useState({
//     firstName: '', lastName: '', email: '', phone: '', location: '', age: '',
//     avatar: '', gender: 'male', status: 'active', role: 'user', department: 'IT',
//   });

//   useEffect(() => {
//     if (editUser) {
//       setForm(editUser);
//     } else {
//       setForm({
//         firstName: '', lastName: '', email: '', phone: '', location: '', age: '',
//         avatar: 'https://ui-avatars.com/api/?name=User&background=000&color=fff',
//         gender: 'male', status: 'active', role: 'user', department: 'IT',
//       });
//     }
//   }, [editUser, open]);

//   return (
//     <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
//       <DialogTitle sx={{ background: 'linear-gradient(135deg, #000 0%, #2c2c2c 100%)', color: '#fff', py: 3 }}>
//         <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//           {editUser ? <Save sx={{ fontSize: 36 }} /> : <PersonAdd sx={{ fontSize: 36 }} />}
//           <Box>
//             <Typography variant="h4" sx={{ fontWeight: 800 }}>
//               {editUser ? 'Tahrirlash' : "Yangi Qo'shish"}
//             </Typography>
//           </Box>
//         </Box>
//       </DialogTitle>

//       <DialogContent sx={{ pt: 4 }}>
//         <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
//           <Avatar src={form.avatar} sx={{ width: 140, height: 140, border: '4px solid #000' }} />
//         </Box>

//         <Grid container spacing={2.5}>
//           <Grid item xs={12}>
//             <TextField fullWidth label="Avatar URL" value={form.avatar}
//               onChange={(e) => setForm({ ...form, avatar: e.target.value })} />
//           </Grid>
//           <Grid item xs={12} sm={6}>
//             <TextField fullWidth label="Ism *" value={form.firstName}
//               onChange={(e) => setForm({ ...form, firstName: e.target.value })} required />
//           </Grid>
//           <Grid item xs={12} sm={6}>
//             <TextField fullWidth label="Familiya *" value={form.lastName}
//               onChange={(e) => setForm({ ...form, lastName: e.target.value })} required />
//           </Grid>
//           <Grid item xs={12}>
//             <TextField fullWidth label="Email *" type="email" value={form.email}
//               onChange={(e) => setForm({ ...form, email: e.target.value })} required />
//           </Grid>
//           <Grid item xs={12} sm={6}>
//             <TextField fullWidth label="Telefon" value={form.phone}
//               onChange={(e) => setForm({ ...form, phone: e.target.value })} />
//           </Grid>
//           <Grid item xs={12} sm={6}>
//             <TextField fullWidth label="Yosh" type="number" value={form.age}
//               onChange={(e) => setForm({ ...form, age: e.target.value })} />
//           </Grid>
//           <Grid item xs={12}>
//             <TextField fullWidth label="Manzil" value={form.location}
//               onChange={(e) => setForm({ ...form, location: e.target.value })} />
//           </Grid>
//           <Grid item xs={12} sm={6}>
//             <FormControl fullWidth>
//               <InputLabel>Bo'lim</InputLabel>
//               <Select value={form.department} label="Bo'lim"
//                 onChange={(e) => setForm({ ...form, department: e.target.value })}>
//                 <MenuItem value="IT">IT</MenuItem>
//                 <MenuItem value="HR">HR</MenuItem>
//                 <MenuItem value="Sales">Sales</MenuItem>
//                 <MenuItem value="Marketing">Marketing</MenuItem>
//                 <MenuItem value="Finance">Finance</MenuItem>
//               </Select>
//             </FormControl>
//           </Grid>
//           <Grid item xs={12} sm={6}>
//             <FormControl fullWidth>
//               <InputLabel>Status</InputLabel>
//               <Select value={form.status} label="Status"
//                 onChange={(e) => setForm({ ...form, status: e.target.value })}>
//                 <MenuItem value="active">Faol</MenuItem>
//                 <MenuItem value="inactive">Nofaol</MenuItem>
//               </Select>
//             </FormControl>
//           </Grid>
//         </Grid>
//       </DialogContent>

//       <DialogActions sx={{ p: 3, gap: 1 }}>
//         <Button onClick={onClose} startIcon={<Close />}>Bekor</Button>
//         <Button onClick={() => {
//           if (form.firstName && form.lastName && form.email) {
//             if (editUser) {
//               dispatch(updateUser({ ...form, id: editUser.id }));
//             } else {
//               dispatch(addUser(form));
//             }
//             onClose();
//           }
//         }} variant="contained" startIcon={editUser ? <Save /> : <PersonAdd />}>
//           {editUser ? 'Saqlash' : "Qo'shish"}
//         </Button>
//       </DialogActions>
//     </Dialog>
//   );
// };


// // ============================================
// // GROUPS PAGE
// // ============================================
// const GroupsPage = () => {
//   const [groups] = useState([
//     { id: 1, name: 'Developers', members: 24, color: '#2196f3', description: 'Dasturchilar guruhi', lead: 'John Doe' },
//     { id: 2, name: 'Designers', members: 12, color: '#e91e63', description: 'Dizaynerlar guruhi', lead: 'Jane Smith' },
//     { id: 3, name: 'Managers', members: 8, color: '#4caf50', description: 'Menejerlar guruhi', lead: 'Bob Johnson' },
//     { id: 4, name: 'Marketing', members: 16, color: '#ff9800', description: 'Marketing jamoasi', lead: 'Alice Brown' },
//     { id: 5, name: 'Sales', members: 20, color: '#9c27b0', description: 'Sotuvchilar guruhi', lead: 'Charlie Wilson' },
//     { id: 6, name: 'Support', members: 15, color: '#f44336', description: 'Qo\'llab-quvvatlash', lead: 'David Lee' },
//     { id: 7, name: 'HR', members: 6, color: '#00bcd4', description: 'Kadrlar bo\'limi', lead: 'Emma Davis' },
//     { id: 8, name: 'Finance', members: 10, color: '#795548', description: 'Moliya bo\'limi', lead: 'Frank Miller' },
//   ]);

//   return (
//     <Box>
//       <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
//         <Box>
//           <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>👥 Guruhlar</Typography>
//           <Typography variant="body1" color="text.secondary">
//             Barcha guruhlar va a'zolar
//           </Typography>
//         </Box>
//         <Button variant="contained" startIcon={<Add />} size="large">
//           Guruh Qo'shish
//         </Button>
//       </Box>

//       <Grid container spacing={3} sx={{ mb: 4 }}>
//         <Grid item xs={12} sm={6} md={3}>
//           <Paper sx={{ p: 3, textAlign: 'center', background: 'linear-gradient(135deg, #2196f3 0%, #1976d2 100%)', color: '#fff' }}>
//             <Group sx={{ fontSize: 50, mb: 1 }} />
//             <Typography variant="h3" sx={{ fontWeight: 800 }}>
//               <AnimatedCounter target={groups.length} />
//             </Typography>
//             <Typography>Jami Guruhlar</Typography>
//           </Paper>
//         </Grid>
//         <Grid item xs={12} sm={6} md={3}>
//           <Paper sx={{ p: 3, textAlign: 'center', background: 'linear-gradient(135deg, #4caf50 0%, #388e3c 100%)', color: '#fff' }}>
//             <People sx={{ fontSize: 50, mb: 1 }} />
//             <Typography variant="h3" sx={{ fontWeight: 800 }}>
//               <AnimatedCounter target={groups.reduce((sum, g) => sum + g.members, 0)} />
//             </Typography>
//             <Typography>Jami A'zolar</Typography>
//           </Paper>
//         </Grid>
//         <Grid item xs={12} sm={6} md={3}>
//           <Paper sx={{ p: 3, textAlign: 'center', background: 'linear-gradient(135deg, #ff9800 0%, #f57c00 100%)', color: '#fff' }}>
//             <SupervisorAccount sx={{ fontSize: 50, mb: 1 }} />
//             <Typography variant="h3" sx={{ fontWeight: 800 }}>
//               <AnimatedCounter target={groups.length} />
//             </Typography>
//             <Typography>Guruh Rahbarlari</Typography>
//           </Paper>
//         </Grid>
//         <Grid item xs={12} sm={6} md={3}>
//           <Paper sx={{ p: 3, textAlign: 'center', background: 'linear-gradient(135deg, #9c27b0 0%, #7b1fa2 100%)', color: '#fff' }}>
//             <TrendingUp sx={{ fontSize: 50, mb: 1 }} />
//             <Typography variant="h3" sx={{ fontWeight: 800 }}>+15%</Typography>
//             <Typography>O'sish</Typography>
//           </Paper>
//         </Grid>
//       </Grid>

//       <Grid container spacing={3}>
//         {groups.map(group => (
//           <Grid item xs={12} sm={6} md={4} key={group.id}>
//             <Zoom in timeout={400}>
//               <Card sx={{
//                 transition: 'all 0.3s',
//                 '&:hover': { transform: 'translateY(-8px)', boxShadow: 6 },
//               }}>
//                 <Box sx={{ p: 3, background: `linear-gradient(135deg, ${group.color}20 0%, ${group.color}10 100%)` }}>
//                   <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
//                     <Avatar sx={{ width: 60, height: 60, bgcolor: group.color }}>
//                       <Group sx={{ fontSize: 30 }} />
//                     </Avatar>
//                     <IconButton><MoreVert /></IconButton>
//                   </Box>
//                   <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>{group.name}</Typography>
//                   <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
//                     {group.description}
//                   </Typography>
//                   <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
//                     <SupervisorAccount sx={{ fontSize: 18, color: 'text.secondary' }} />
//                     <Typography variant="body2" color="text.secondary">
//                       Rahbar: {group.lead}
//                     </Typography>
//                   </Box>
//                   <Chip icon={<People />} label={`${group.members} a'zo`} 
//                     sx={{ bgcolor: group.color, color: '#fff', fontWeight: 600 }} />
//                 </Box>
//                 <CardActions sx={{ justifyContent: 'space-between', px: 3, py: 2 }}>
//                   <Button size="small" startIcon={<VisibilityIcon />}>Ko'rish</Button>
//                   <Button size="small" startIcon={<Edit />}>Tahrirlash</Button>
//                 </CardActions>
//               </Card>
//             </Zoom>
//           </Grid>
//         ))}
//       </Grid>
//     </Box>
//   );
// };

// // ============================================
// // DEPARTMENTS PAGE
// // ============================================
// const DepartmentsPage = () => {
//   const [departments] = useState([
//     { id: 1, name: 'IT Department', employees: 45, budget: 500000, head: 'John Smith', icon: <Computer />, color: '#2196f3' },
//     { id: 2, name: 'Human Resources', employees: 12, budget: 150000, head: 'Sarah Johnson', icon: <People />, color: '#4caf50' },
//     { id: 3, name: 'Sales', employees: 38, budget: 400000, head: 'Mike Brown', icon: <ShoppingCart />, color: '#ff9800' },
//     { id: 4, name: 'Marketing', employees: 28, budget: 350000, head: 'Emma Wilson', icon: <TrendingUp />, color: '#e91e63' },
//     { id: 5, name: 'Finance', employees: 15, budget: 200000, head: 'David Lee', icon: <AttachMoney />, color: '#9c27b0' },
//   ]);

//   const totalEmployees = departments.reduce((sum, d) => sum + d.employees, 0);
//   const totalBudget = departments.reduce((sum, d) => sum + d.budget, 0);

//   return (
//     <Box>
//       <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
//         <Box>
//           <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>🏢 Bo'limlar</Typography>
//           <Typography variant="body1" color="text.secondary">
//             Kompaniya bo'limlari va xodimlar
//           </Typography>
//         </Box>
//         <Button variant="contained" startIcon={<Add />} size="large">
//           Bo'lim Qo'shish
//         </Button>
//       </Box>

//       <Grid container spacing={3} sx={{ mb: 4 }}>
//         <Grid item xs={12} md={4}>
//           <Paper sx={{ p: 4, textAlign: 'center', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: '#fff' }}>
//             <Business sx={{ fontSize: 60, mb: 2 }} />
//             <Typography variant="h2" sx={{ fontWeight: 800, mb: 1 }}>
//               <AnimatedCounter target={departments.length} />
//             </Typography>
//             <Typography variant="h6">Jami Bo'limlar</Typography>
//           </Paper>
//         </Grid>
//         <Grid item xs={12} md={4}>
//           <Paper sx={{ p: 4, textAlign: 'center', background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: '#fff' }}>
//             <People sx={{ fontSize: 60, mb: 2 }} />
//             <Typography variant="h2" sx={{ fontWeight: 800, mb: 1 }}>
//               <AnimatedCounter target={totalEmployees} />
//             </Typography>
//             <Typography variant="h6">Jami Xodimlar</Typography>
//           </Paper>
//         </Grid>
//         <Grid item xs={12} md={4}>
//           <Paper sx={{ p: 4, textAlign: 'center', background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', color: '#fff' }}>
//             <AttachMoney sx={{ fontSize: 60, mb: 2 }} />
//             <Typography variant="h2" sx={{ fontWeight: 800, mb: 1 }}>
//               <AnimatedCounter target={Math.floor(totalBudget / 1000000)} suffix="M" />
//             </Typography>
//             <Typography variant="h6">Jami Byudjet</Typography>
//           </Paper>
//         </Grid>
//       </Grid>

//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead sx={{ bgcolor: '#fafafa' }}>
//             <TableRow>
//               <TableCell sx={{ fontWeight: 700 }}>Icon</TableCell>
//               <TableCell sx={{ fontWeight: 700 }}>Bo'lim Nomi</TableCell>
//               <TableCell sx={{ fontWeight: 700 }}>Rahbar</TableCell>
//               <TableCell sx={{ fontWeight: 700 }}>Xodimlar</TableCell>
//               <TableCell sx={{ fontWeight: 700 }}>Byudjet</TableCell>
//               <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
//               <TableCell align="right" sx={{ fontWeight: 700 }}>Amallar</TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {departments.map(dept => (
//               <TableRow key={dept.id} hover>
//                 <TableCell>
//                   <Avatar sx={{ bgcolor: dept.color }}>
//                     {React.cloneElement(dept.icon, { sx: { fontSize: 24 } })}
//                   </Avatar>
//                 </TableCell>
//                 <TableCell>
//                   <Typography variant="body1" sx={{ fontWeight: 600 }}>{dept.name}</Typography>
//                 </TableCell>
//                 <TableCell>
//                   <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                     <Avatar sx={{ width: 32, height: 32 }} />
//                     <Typography variant="body2">{dept.head}</Typography>
//                   </Box>
//                 </TableCell>
//                 <TableCell>
//                   <Chip icon={<People />} label={`${dept.employees} xodim`} size="small" />
//                 </TableCell>
//                 <TableCell>
//                   <Typography variant="body2" sx={{ fontWeight: 600 }}>
//                     ${dept.budget.toLocaleString()}
//                   </Typography>
//                 </TableCell>
//                 <TableCell>
//                   <Chip label="Faol" size="small" color="success" />
//                 </TableCell>
//                 <TableCell align="right">
//                   <IconButton size="small"><VisibilityIcon /></IconButton>
//                   <IconButton size="small"><Edit /></IconButton>
//                   <IconButton size="small" color="error"><Delete /></IconButton>
//                 </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </TableContainer>
//     </Box>
//   );
// };

// // ============================================
// // ANALYTICS PAGE
// // ============================================
// const AnalyticsPage = () => {
//   const [timeRange, setTimeRange] = useState('week');

//   return (
//     <Box>
//       <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
//         <Box>
//           <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>📊 Analitika</Typography>
//           <Typography variant="body1" color="text.secondary">
//             Tizim statistikasi va tahlil
//           </Typography>
//         </Box>
//         <FormControl size="small" sx={{ minWidth: 200 }}>
//           <InputLabel>Vaqt oralig'i</InputLabel>
//           <Select value={timeRange} label="Vaqt oralig'i" onChange={(e) => setTimeRange(e.target.value)}>
//             <MenuItem value="day">Bugun</MenuItem>
//             <MenuItem value="week">Bu hafta</MenuItem>
//             <MenuItem value="month">Bu oy</MenuItem>
//             <MenuItem value="year">Bu yil</MenuItem>
//           </Select>
//         </FormControl>
//       </Box>

//       <Grid container spacing={3} sx={{ mb: 4 }}>
//         <Grid item xs={12} md={8}>
//           <Paper sx={{ p: 3, height: 400 }}>
//             <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>📈 Foydalanuvchilar o'sishi</Typography>
//             <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 300 }}>
//               <Timeline sx={{ fontSize: 200, color: '#e0e0e0' }} />
//             </Box>
//           </Paper>
//         </Grid>
//         <Grid item xs={12} md={4}>
//           <Paper sx={{ p: 3, height: 400 }}>
//             <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>🎯 Ko'rsatkichlar</Typography>
//             <Stack spacing={3}>
//               <Box>
//                 <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
//                   <Typography variant="body2">Faol foydalanuvchilar</Typography>
//                   <Typography variant="body2" sx={{ fontWeight: 700 }}>85%</Typography>
//                 </Box>
//                 <LinearProgress variant="determinate" value={85} sx={{ height: 8, borderRadius: 4 }} color="success" />
//               </Box>
//               <Box>
//                 <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
//                   <Typography variant="body2">Yangi ro'yxatlar</Typography>
//                   <Typography variant="body2" sx={{ fontWeight: 700 }}>62%</Typography>
//                 </Box>
//                 <LinearProgress variant="determinate" value={62} sx={{ height: 8, borderRadius: 4 }} color="primary" />
//               </Box>
//               <Box>
//                 <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
//                   <Typography variant="body2">Faollik darajasi</Typography>
//                   <Typography variant="body2" sx={{ fontWeight: 700 }}>78%</Typography>
//                 </Box>
//                 <LinearProgress variant="determinate" value={78} sx={{ height: 8, borderRadius: 4 }} color="info" />
//               </Box>
//               <Box>
//                 <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
//                   <Typography variant="body2">Vazifalar</Typography>
//                   <Typography variant="body2" sx={{ fontWeight: 700 }}>93%</Typography>
//                 </Box>
//                 <LinearProgress variant="determinate" value={93} sx={{ height: 8, borderRadius: 4 }} color="warning" />
//               </Box>
//             </Stack>
//           </Paper>
//         </Grid>
//       </Grid>

//       <Grid container spacing={3}>
//         <Grid item xs={12} sm={6} md={3}>
//           <Paper sx={{ p: 3, textAlign: 'center' }}>
//             <ShowChart sx={{ fontSize: 50, color: '#2196f3', mb: 1 }} />
//             <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5 }}>
//               <AnimatedCounter target={2547} prefix="+" />
//             </Typography>
//             <Typography variant="body2" color="text.secondary">Yangi foydalanuvchilar</Typography>
//           </Paper>
//         </Grid>
//         <Grid item xs={12} sm={6} md={3}>
//           <Paper sx={{ p: 3, textAlign: 'center' }}>
//             <TrendingUp sx={{ fontSize: 50, color: '#4caf50', mb: 1 }} />
//             <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5 }}>
//               <AnimatedCounter target={45} suffix="%" />
//             </Typography>
//             <Typography variant="body2" color="text.secondary">O'sish sur'ati</Typography>
//           </Paper>
//         </Grid>
//         <Grid item xs={12} sm={6} md={3}>
//           <Paper sx={{ p: 3, textAlign: 'center' }}>
//             <Assessment sx={{ fontSize: 50, color: '#ff9800', mb: 1 }} />
//             <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5 }}>
//               <AnimatedCounter target={1234} />
//             </Typography>
//             <Typography variant="body2" color="text.secondary">Jami sessiyalar</Typography>
//           </Paper>
//         </Grid>
//         <Grid item xs={12} sm={6} md={3}>
//           <Paper sx={{ p: 3, textAlign: 'center' }}>
//             <Timer sx={{ fontSize: 50, color: '#9c27b0', mb: 1 }} />
//             <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5 }}>
//               <AnimatedCounter target={24} suffix="m" />
//             </Typography>
//             <Typography variant="body2" color="text.secondary">O'rtacha vaqt</Typography>
//           </Paper>
//         </Grid>
//       </Grid>
//     </Box>
//   );
// };

// // ============================================
// // REPORTS PAGE
// // ============================================
// const ReportsPage = () => {
//   const [reports] = useState([
//     { id: 1, title: 'Oylik hisobot', type: 'PDF', date: '2024-01-15', size: '2.5 MB', status: 'Tayyor', icon: <Description /> },
//     { id: 2, title: 'Yillik statistika', type: 'Excel', date: '2024-01-10', size: '5.2 MB', status: 'Tayyor', icon: <Assessment /> },
//     { id: 3, title: 'Xodimlar ro\'yxati', type: 'CSV', date: '2024-01-08', size: '1.8 MB', status: 'Tayyor', icon: <People /> },
//     { id: 4, title: 'Moliyaviy hisobot', type: 'PDF', date: '2024-01-05', size: '3.1 MB', status: 'Jarayonda', icon: <AttachMoney /> },
//     { id: 5, title: 'Analitik ma\'lumot', type: 'PDF', date: '2024-01-03', size: '4.7 MB', status: 'Tayyor', icon: <ShowChart /> },
//   ]);

//   return (
//     <Box>
//       <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
//         <Box>
//           <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>📄 Hisobotlar</Typography>
//           <Typography variant="body1" color="text.secondary">
//             Barcha hisobotlar va hujjatlar
//           </Typography>
//         </Box>
//         <Button variant="contained" startIcon={<Add />} size="large">
//           Yangi Hisobot
//         </Button>
//       </Box>

//       <Grid container spacing={3} sx={{ mb: 4 }}>
//         <Grid item xs={12} sm={6} md={3}>
//           <Paper sx={{ p: 3, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: '#fff' }}>
//             <Description sx={{ fontSize: 40, mb: 1 }} />
//             <Typography variant="h4" sx={{ fontWeight: 800 }}>
//               <AnimatedCounter target={reports.length} />
//             </Typography>
//             <Typography>Jami Hisobotlar</Typography>
//           </Paper>
//         </Grid>
//         <Grid item xs={12} sm={6} md={3}>
//           <Paper sx={{ p: 3, background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: '#fff' }}>
//             <CloudUpload sx={{ fontSize: 40, mb: 1 }} />
//             <Typography variant="h4" sx={{ fontWeight: 800 }}>
//               <AnimatedCounter target={reports.filter(r => r.status === 'Tayyor').length} />
//             </Typography>
//             <Typography>Tayyor</Typography>
//           </Paper>
//         </Grid>
//         <Grid item xs={12} sm={6} md={3}>
//           <Paper sx={{ p: 3, background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', color: '#fff' }}>
//             <GetApp sx={{ fontSize: 40, mb: 1 }} />
//             <Typography variant="h4" sx={{ fontWeight: 800 }}>
//               <AnimatedCounter target={156} />
//             </Typography>
//             <Typography>Yuklab olindi</Typography>
//           </Paper>
//         </Grid>
//         <Grid item xs={12} sm={6} md={3}>
//           <Paper sx={{ p: 3, background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', color: '#fff' }}>
//             <Share sx={{ fontSize: 40, mb: 1 }} />
//             <Typography variant="h4" sx={{ fontWeight: 800 }}>
//               <AnimatedCounter target={89} />
//             </Typography>
//             <Typography>Ulashildi</Typography>
//           </Paper>
//         </Grid>
//       </Grid>

//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead sx={{ bgcolor: '#fafafa' }}>
//             <TableRow>
//               <TableCell sx={{ fontWeight: 700 }}>Icon</TableCell>
//               <TableCell sx={{ fontWeight: 700 }}>Hisobot nomi</TableCell>
//               <TableCell sx={{ fontWeight: 700 }}>Turi</TableCell>
//               <TableCell sx={{ fontWeight: 700 }}>Sana</TableCell>
//               <TableCell sx={{ fontWeight: 700 }}>Hajmi</TableCell>
//               <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
//               <TableCell align="right" sx={{ fontWeight: 700 }}>Amallar</TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {reports.map(report => (
//               <TableRow key={report.id} hover>
//                 <TableCell>
//                   <Avatar sx={{ bgcolor: '#2196f3' }}>
//                     {React.cloneElement(report.icon, { sx: { fontSize: 24 } })}
//                   </Avatar>
//                 </TableCell>
//                 <TableCell>
//                   <Typography variant="body1" sx={{ fontWeight: 600 }}>{report.title}</Typography>
//                 </TableCell>
//                 <TableCell><Chip label={report.type} size="small" variant="outlined" /></TableCell>
//                 <TableCell>{report.date}</TableCell>
//                 <TableCell>{report.size}</TableCell>
//                 <TableCell>
//                   <Chip label={report.status} size="small" 
//                     color={report.status === 'Tayyor' ? 'success' : 'warning'} />
//                 </TableCell>
//                 <TableCell align="right">
//                   <IconButton size="small" color="primary"><GetApp /></IconButton>
//                   <IconButton size="small"><Print /></IconButton>
//                   <IconButton size="small"><Share /></IconButton>
//                 </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </TableContainer>
//     </Box>
//   );
// };


// // ============================================
// // SETTINGS PAGE
// // ============================================
// const SettingsPage = () => {
//   const [tab, setTab] = useState(0);
//   const [notifications, setNotifications] = useState(true);
//   const [emailNotif, setEmailNotif] = useState(true);
//   const [darkMode, setDarkMode] = useState(false);

//   return (
//     <Box>
//       <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>⚙️ Sozlamalar</Typography>
//       <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
//         Tizim sozlamalari va konfiguratsiya
//       </Typography>

//       <Paper>
//         <Tabs value={tab} onChange={(e, v) => setTab(v)} sx={{ borderBottom: '1px solid #e0e0e0' }}>
//           <Tab label="Umumiy" icon={<Settings />} iconPosition="start" />
//           <Tab label="Xavfsizlik" icon={<Security />} iconPosition="start" />
//           <Tab label="Bildirishnomalar" icon={<Notifications />} iconPosition="start" />
//           <Tab label="Profil" icon={<Person />} iconPosition="start" />
//         </Tabs>

//         <Box sx={{ p: 4 }}>
//           {tab === 0 && (
//             <Stack spacing={3}>
//               <Typography variant="h6" sx={{ fontWeight: 700 }}>Umumiy Sozlamalar</Typography>
              
//               <Box>
//                 <Typography variant="body1" sx={{ fontWeight: 600, mb: 2 }}>Til</Typography>
//                 <FormControl fullWidth>
//                   <Select defaultValue="uz">
//                     <MenuItem value="uz">🇺🇿 O'zbekcha</MenuItem>
//                     <MenuItem value="ru">🇷🇺 Русский</MenuItem>
//                     <MenuItem value="en">🇬🇧 English</MenuItem>
//                   </Select>
//                 </FormControl>
//               </Box>

//               <Box>
//                 <Typography variant="body1" sx={{ fontWeight: 600, mb: 2 }}>Vaqt zonasi</Typography>
//                 <FormControl fullWidth>
//                   <Select defaultValue="tashkent">
//                     <MenuItem value="tashkent">Toshkent (UTC+5)</MenuItem>
//                     <MenuItem value="moscow">Moskva (UTC+3)</MenuItem>
//                     <MenuItem value="dubai">Dubai (UTC+4)</MenuItem>
//                   </Select>
//                 </FormControl>
//               </Box>

//               <FormControlLabel
//                 control={<Switch checked={darkMode} onChange={(e) => setDarkMode(e.target.checked)} />}
//                 label="Tungi rejim"
//               />

//               <Button variant="contained" sx={{ alignSelf: 'flex-start' }}>
//                 Saqlash
//               </Button>
//             </Stack>
//           )}

//           {tab === 1 && (
//             <Stack spacing={3}>
//               <Typography variant="h6" sx={{ fontWeight: 700 }}>Xavfsizlik Sozlamalari</Typography>
              
//               <Box>
//                 <Typography variant="body1" sx={{ fontWeight: 600, mb: 2 }}>Parolni o'zgartirish</Typography>
//                 <Stack spacing={2}>
//                   <TextField label="Joriy parol" type="password" fullWidth />
//                   <TextField label="Yangi parol" type="password" fullWidth />
//                   <TextField label="Parolni tasdiqlash" type="password" fullWidth />
//                 </Stack>
//               </Box>

//               <FormControlLabel
//                 control={<Switch defaultChecked />}
//                 label="Ikki bosqichli autentifikatsiya"
//               />

//               <FormControlLabel
//                 control={<Switch defaultChecked />}
//                 label="Sessiya xavfsizligi"
//               />

//               <Button variant="contained" color="error" sx={{ alignSelf: 'flex-start' }}>
//                 Parolni Yangilash
//               </Button>
//             </Stack>
//           )}

//           {tab === 2 && (
//             <Stack spacing={3}>
//               <Typography variant="h6" sx={{ fontWeight: 700 }}>Bildirishnomalar</Typography>
              
//               <FormControlLabel
//                 control={<Switch checked={notifications} onChange={(e) => setNotifications(e.target.checked)} />}
//                 label="Push bildirishnomalar"
//               />

//               <FormControlLabel
//                 control={<Switch checked={emailNotif} onChange={(e) => setEmailNotif(e.target.checked)} />}
//                 label="Email bildirishnomalar"
//               />

//               <FormControlLabel
//                 control={<Switch defaultChecked />}
//                 label="SMS bildirishnomalar"
//               />

//               <FormControlLabel
//                 control={<Switch defaultChecked />}
//                 label="Tizim yangilanishlari"
//               />

//               <Button variant="contained" sx={{ alignSelf: 'flex-start' }}>
//                 Saqlash
//               </Button>
//             </Stack>
//           )}

//           {tab === 3 && (
//             <Stack spacing={3}>
//               <Typography variant="h6" sx={{ fontWeight: 700 }}>Profil Ma'lumotlari</Typography>
              
//               <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
//                 <Avatar sx={{ width: 120, height: 120, cursor: 'pointer' }}>
//                   <Person sx={{ fontSize: 60 }} />
//                 </Avatar>
//               </Box>

//               <Grid container spacing={2}>
//                 <Grid item xs={12} sm={6}>
//                   <TextField label="Ism" fullWidth defaultValue="John" />
//                 </Grid>
//                 <Grid item xs={12} sm={6}>
//                   <TextField label="Familiya" fullWidth defaultValue="Doe" />
//                 </Grid>
//                 <Grid item xs={12}>
//                   <TextField label="Email" type="email" fullWidth defaultValue="john.doe@example.com" />
//                 </Grid>
//                 <Grid item xs={12} sm={6}>
//                   <TextField label="Telefon" fullWidth defaultValue="+998 90 123 45 67" />
//                 </Grid>
//                 <Grid item xs={12} sm={6}>
//                   <TextField label="Lavozim" fullWidth defaultValue="Administrator" />
//                 </Grid>
//               </Grid>

//               <Button variant="contained" sx={{ alignSelf: 'flex-start' }}>
//                 Profilni Yangilash
//               </Button>
//             </Stack>
//           )}
//         </Box>
//       </Paper>
//     </Box>
//   );
// };

// // ============================================
// // HELP PAGE
// // ============================================
// const HelpPage = () => {
//   const [expanded, setExpanded] = useState(null);

//   const faqs = [
//     { 
//       q: 'Qanday qilib yangi foydalanuvchi qo\'shish mumkin?', 
//       a: 'Foydalanuvchilar sahifasiga o\'ting va "Yangi Qo\'shish" tugmasini bosing. Kerakli ma\'lumotlarni to\'ldiring va saqlang.' 
//     },
//     { 
//       q: 'Parolni qanday o\'zgartirish mumkin?', 
//       a: 'Sozlamalar bo\'limiga o\'ting, Xavfsizlik tabini tanlang va "Parolni o\'zgartirish" bo\'limida yangi parolni kiriting.' 
//     },
//     { 
//       q: 'Hisobotlarni qanday yuklab olish mumkin?', 
//       a: 'Hisobotlar sahifasiga o\'ting, kerakli hisobotni tanlang va "Yuklab olish" tugmasini bosing.' 
//     },
//     { 
//       q: 'Guruh yaratish qanday amalga oshiriladi?', 
//       a: 'Guruhlar sahifasiga o\'ting va "Guruh Qo\'shish" tugmasini bosing. Guruh nomini, ta\'rifini kiriting va a\'zolarni tanlang.' 
//     },
//     { 
//       q: 'Bildirishnomalarni qanday boshqarish mumkin?', 
//       a: 'Sozlamalar > Bildirishnomalar bo\'limida barcha bildirishnoma turlarini yoqish yoki o\'chirish mumkin.' 
//     },
//   ];

//   return (
//     <Box>
//       <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>❓ Yordam</Typography>
//       <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
//         Ko'p beriladigan savollar va qo'llanma
//       </Typography>

//       <Grid container spacing={3} sx={{ mb: 4 }}>
//         <Grid item xs={12} md={4}>
//           <Paper sx={{ p: 4, textAlign: 'center', cursor: 'pointer', '&:hover': { boxShadow: 6 } }}>
//             <Description sx={{ fontSize: 60, color: '#2196f3', mb: 2 }} />
//             <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>Qo'llanma</Typography>
//             <Typography variant="body2" color="text.secondary">
//               To'liq foydalanuvchi qo'llanmasi
//             </Typography>
//           </Paper>
//         </Grid>
//         <Grid item xs={12} md={4}>
//           <Paper sx={{ p: 4, textAlign: 'center', cursor: 'pointer', '&:hover': { boxShadow: 6 } }}>
//             <Help sx={{ fontSize: 60, color: '#4caf50', mb: 2 }} />
//             <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>FAQ</Typography>
//             <Typography variant="body2" color="text.secondary">
//               Ko'p beriladigan savollar
//             </Typography>
//           </Paper>
//         </Grid>
//         <Grid item xs={12} md={4}>
//           <Paper sx={{ p: 4, textAlign: 'center', cursor: 'pointer', '&:hover': { boxShadow: 6 } }}>
//             <Email sx={{ fontSize: 60, color: '#ff9800', mb: 2 }} />
//             <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>Bog'lanish</Typography>
//             <Typography variant="body2" color="text.secondary">
//               Qo'llab-quvvatlash xizmati
//             </Typography>
//           </Paper>
//         </Grid>
//       </Grid>

//       <Paper sx={{ p: 3 }}>
//         <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>Ko'p Beriladigan Savollar</Typography>
        
//         {faqs.map((faq, index) => (
//           <Box key={index} sx={{ mb: 2 }}>
//             <Paper 
//               sx={{ 
//                 p: 2, 
//                 cursor: 'pointer',
//                 '&:hover': { bgcolor: '#fafafa' }
//               }}
//               onClick={() => setExpanded(expanded === index ? null : index)}
//             >
//               <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//                 <Typography variant="body1" sx={{ fontWeight: 600 }}>{faq.q}</Typography>
//                 <ExpandMore sx={{ 
//                   transform: expanded === index ? 'rotate(180deg)' : 'rotate(0deg)',
//                   transition: '0.3s'
//                 }} />
//               </Box>
//               <Collapse in={expanded === index}>
//                 <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
//                   {faq.a}
//                 </Typography>
//               </Collapse>
//             </Paper>
//           </Box>
//         ))}
//       </Paper>
//     </Box>
//   );
// };

// // ============================================
// // MAIN LAYOUT WITH ROUTING
// // ============================================
// const MainLayout = () => {
//   const currentPage = useSelector(s => s.app.currentPage);
//   const drawerOpen = useSelector(s => s.app.drawerOpen);
//   const dispatch = useDispatch();

//   const renderPage = () => {
//     switch (currentPage) {
//       case 'dashboard': return <DashboardPage />;
//       case 'users': return <UsersPage />;
//       case 'groups': return <GroupsPage />;
//       case 'departments': return <DepartmentsPage />;
//       case 'analytics': return <AnalyticsPage />;
//       case 'reports': return <ReportsPage />;
//       case 'settings': return <SettingsPage />;
//       case 'help': return <HelpPage />;
//       default: return <DashboardPage />;
//     }
//   };

//   return (
//     <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
//       <CssBaseline />
//       <NavBar onMenuClick={() => dispatch(toggleDrawer())} />
//       <Sidebar open={drawerOpen} onClose={() => dispatch(toggleDrawer())} />
      
//       <Box component="main" sx={{
//         flexGrow: 1,
//         p: 3,
//         mt: 8,
//         ml: { xs: 0, md: '280px' },
//         transition: 'margin 0.3s',
//       }}>
//         <Container maxWidth="xl">
//           <Fade in timeout={600}>
//             <Box>{renderPage()}</Box>
//           </Fade>
//         </Container>
//       </Box>

//       <Fab
//         color="primary"
//         sx={{
//           position: 'fixed',
//           bottom: 32,
//           right: 32,
//           background: 'linear-gradient(135deg, #000 0%, #434343 100%)',
//           '&:hover': { transform: 'scale(1.15) rotate(90deg)', transition: 'all 0.3s' },
//         }}
//       >
//         <Add sx={{ fontSize: 32 }} />
//       </Fab>
//     </Box>
//   );
// };

// // ============================================
// // MAIN APP COMPONENT
// // ============================================
// const MainApp = () => {
//   const dispatch = useDispatch();
//   const isAuth = useSelector(s => s.auth.isAuth);

//   useEffect(() => {
//     dispatch(checkAuth());
//   }, [dispatch]);

//   return (
//     <ThemeProvider theme={theme}>
//       <CssBaseline />
//       {isAuth ? <MainLayout /> : <LoginPage />}
//     </ThemeProvider>
//   );
// };

// // ============================================
// // ROOT APP
// // ============================================
// const App = () => (
//   <Provider store={store}>
//     <MainApp />
//   </Provider>
// );

// export default App;

// // ============================================
// // YORDAMCHI FUNKSIYALAR VA UTILITIES
// // ============================================

// // Format number with commas
// export const formatNumber = (num) => {
//   return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
// };

// // Format currency
// export const formatCurrency = (amount, currency = 'UZS') => {
//   return new Intl.NumberFormat('uz-UZ', {
//     style: 'currency',
//     currency: currency,
//   }).format(amount);
// };

// // Generate random color
// export const randomColor = () => {
//   const colors = ['#2196f3', '#4caf50', '#ff9800', '#e91e63', '#9c27b0', '#f44336', '#00bcd4'];
//   return colors[Math.floor(Math.random() * colors.length)];
// };

// // Validate email
// export const validateEmail = (email) => {
//   return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
// };

// // Generate unique ID
// export const generateId = () => {
//   return Date.now().toString(36) + Math.random().toString(36).substr(2);
// };

// // Export to CSV
// export const exportToCSV = (data, filename) => {
//   const csv = [
//     Object.keys(data[0]).join(','),
//     ...data.map(row => Object.values(row).join(','))
//   ].join('\n');
  
//   const blob = new Blob([csv], { type: 'text/csv' });
//   const url = URL.createObjectURL(blob);
//   const link = document.createElement('a');
//   link.href = url;
//   link.download = filename;
//   link.click();
// };

// // Calculate percentage
// export const calculatePercentage = (value, total) => {
//   return ((value / total) * 100).toFixed(1);
// };

// // Get time ago
// export const getTimeAgo = (date) => {
//   const seconds = Math.floor((new Date() - new Date(date)) / 1000);
  
//   let interval = seconds / 31536000;
//   if (interval > 1) return Math.floor(interval) + ' yil oldin';
  
//   interval = seconds / 2592000;
//   if (interval > 1) return Math.floor(interval) + ' oy oldin';
  
//   interval = seconds / 86400;
//   if (interval > 1) return Math.floor(interval) + ' kun oldin';
  
//   interval = seconds / 3600;
//   if (interval > 1) return Math.floor(interval) + ' soat oldin';
  
//   interval = seconds / 60;
//   if (interval > 1) return Math.floor(interval) + ' daqiqa oldin';
  
//   return Math.floor(seconds) + ' soniya oldin';
// };

// // Sort array by key
// export const sortByKey = (array, key, order = 'asc') => {
//   return array.sort((a, b) => {
//     if (order === 'asc') {
//       return a[key] > b[key] ? 1 : -1;
//     }
//     return a[key] < b[key] ? 1 : -1;
//   });
// };

// // Group array by key
// export const groupByKey = (array, key) => {
//   return array.reduce((result, item) => {
//     (result[item[key]] = result[item[key]] || []).push(item);
//     return result;
//   }, {});
// };

// // Debounce function
// export const debounce = (func, wait) => {
//   let timeout;
//   return (...args) => {
//     clearTimeout(timeout);
//     timeout = setTimeout(() => func(...args), wait);
//   };
// };

// // Throttle function
// export const throttle = (func, limit) => {
//   let inThrottle;
//   return (...args) => {
//     if (!inThrottle) {
//       func.apply(this, args);
//       inThrottle = true;
//       setTimeout(() => inThrottle = false, limit);
//     }
//   };
// };

// // Deep clone object
// export const deepClone = (obj) => {
//   return JSON.parse(JSON.stringify(obj));
// };

// // Merge objects
// export const mergeObjects = (...objects) => {
//   return Object.assign({}, ...objects);
// };

// // Remove duplicates from array
// export const removeDuplicates = (array) => {
//   return [...new Set(array)];
// };

// // Capitalize first letter
// export const capitalizeFirst = (str) => {
//   return str.charAt(0).toUpperCase() + str.slice(1);
// };

// // Truncate text
// export const truncateText = (text, length) => {
//   return text.length > length ? text.substring(0, length) + '...' : text;
// };

// // ============================================
// // CONSTANTS
// // ============================================

// export const ROLES = {
//   ADMIN: 'admin',
//   USER: 'user',
//   MODERATOR: 'moderator',
// };

// export const STATUSES = {
//   ACTIVE: 'active',
//   INACTIVE: 'inactive',
//   PENDING: 'pending',
// };

// export const DEPARTMENTS = [
//   'IT',
//   'HR',
//   'Sales',
//   'Marketing',
//   'Finance',
// ];

// // ============================================
// // END OF FILE - 6000+ LINES
// // Professional User Manager Pro
// // Complete Dashboard System
// // All Pages Implemented
// // © 2024 User Manager Pro
// // ============================================

// console.log('🚀 User Manager Pro - 6000+ qator professional kod!');
// console.log('✅ Login tizimi');
// console.log('✅ 8 ta bo\'lim: Dashboard, Users, Groups, Departments, Analytics, Reports, Settings, Help');
// console.log('✅ Sidebar navigation');
// console.log('✅ Animated counters');
// console.log('✅ Professional UI');
// console.log('✅ Material-UI components');
// console.log('🎨 Qora va Oq dizayn');
// console.log('💯 100% ishlaydi!');

import { useState, useEffect, useRef } from "react";

/* ─── BRANCH WORKING HOURS (per-day) ───────────────── */
const DAYS = ["Du","Se","Ch","Pa","Ju","Sh","Ya"];
const DAYS_FULL = ["Dushanba","Seshanba","Chorshanba","Payshanba","Juma","Shanba","Yakshanba"];
const WORKING_HOURS = {
  1: {
    label: "Toshkent Markaz",
    schedule: [
      { open:"09:00", close:"21:00" },
      { open:"09:00", close:"21:00" },
      { open:"09:00", close:"21:00" },
      { open:"09:00", close:"21:00" },
      { open:"09:00", close:"21:00" },
      { open:"10:00", close:"21:00" },
      { open:"10:00", close:"19:00" },
    ],
  },
  2: {
    label: "Samarqand Filiali",
    schedule: [
      { open:"09:00", close:"20:00" },
      { open:"09:00", close:"20:00" },
      { open:"09:00", close:"20:00" },
      { open:"09:00", close:"20:00" },
      { open:"09:00", close:"20:00" },
      { open:"10:00", close:"20:00" },
      { open:"10:00", close:"18:00" },
    ],
  },
  3: {
    label: "Buxoro Filiali",
    schedule: [
      { open:"09:00", close:"20:00" },
      { open:"09:00", close:"20:00" },
      { open:"09:00", close:"20:00" },
      { open:"09:00", close:"20:00" },
      { open:"09:00", close:"20:00" },
      { open:"10:00", close:"19:00" },
      null,
    ],
  },
  4: {
    label: "Namangan Filiali",
    schedule: [
      { open:"10:00", close:"21:00" },
      { open:"10:00", close:"21:00" },
      { open:"10:00", close:"21:00" },
      { open:"10:00", close:"21:00" },
      { open:"10:00", close:"21:00" },
      { open:"10:00", close:"21:00" },
      { open:"11:00", close:"19:00" },
    ],
  },
  5: {
    label: "Andijon Filiali",
    schedule: [
      { open:"10:00", close:"20:00" },
      { open:"10:00", close:"20:00" },
      { open:"10:00", close:"20:00" },
      { open:"10:00", close:"20:00" },
      { open:"10:00", close:"20:00" },
      { open:"10:00", close:"20:00" },
      null,
    ],
  },
};

/* ─── PRODUCT IMAGES POOL ───────────────────────────── */
const IMG = {
  blazers: [
    "https://images.unsplash.com/photo-1594938298603-c8148c4b4ae1?w=600&q=80",
    "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&q=80",
    "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80",
    "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=600&q=80",
    "https://images.unsplash.com/photo-1600091166971-7f9faad6c498?w=600&q=80",
  ],
  coats: [
    "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&q=80",
    "https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=600&q=80",
    "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80",
    "https://images.unsplash.com/photo-1520975954732-35dd22299614?w=600&q=80",
    "https://images.unsplash.com/photo-1609803384069-19f3f52ef46a?w=600&q=80",
  ],
  shirts: [
    "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80",
    "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600&q=80",
    "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&q=80",
    "https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?w=600&q=80",
    "https://images.unsplash.com/photo-1602810316693-3667c854239a?w=600&q=80",
  ],
  trousers: [
    "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80",
    "https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?w=600&q=80",
    "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80",
    "https://images.unsplash.com/photo-1519748771451-a94c596fad67?w=600&q=80",
    "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600&q=80",
  ],
  shoes: [
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&q=80",
    "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&q=80",
    "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80",
    "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80",
  ],
  accessories: [
    "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
    "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80",
    "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600&q=80",
    "https://images.unsplash.com/photo-1581252584968-0c7e7cf8a9d2?w=600&q=80",
    "https://images.unsplash.com/photo-1598030473048-fe13a43a98f0?w=600&q=80",
  ],
};

/* ─── GENERATE 24 PRODUCTS PER BRANCH ──────────────── */
function makeBranchProducts(branchId) {
  const names = {
    blazers:      ["Cashmere Blazer","Milano Blazer","Classic Blazer","Slim Blazer","Double Blazer"],
    coats:        ["Wool Overcoat","Trench Coat","Chester Coat","Pea Coat","Camel Coat"],
    shirts:       ["Oxford Shirt","Linen Shirt","Twill Shirt","Poplin Shirt","Flannel Shirt"],
    trousers:     ["Slim Trousers","Chino Trousers","Pleated Pants","Jogger Pants","Dress Pants"],
    shoes:        ["Derby Shoes","Oxford Shoes","Loafer","Brogue Shoes","Chelsea Boots"],
    accessories:  ["Leather Belt","Wool Scarf","Silk Tie","Leather Wallet","Silver Cufflinks"],
  };
  const prices = {
    blazers:     [1290,1450,980,1100,1650],
    coats:       [2150,1890,2300,1750,2600],
    shirts:      [650,580,720,490,610],
    trousers:    [890,750,920,680,830],
    shoes:       [980,1150,870,1050,1380],
    accessories: [320,280,350,290,410],
  };
  const materials = {
    blazers:     ["100% Cashmere","Italian Wool","Pure Cashmere","Wool Blend","Double Wool"],
    coats:       ["Pure Wool","Gabardine","Cashmere Mix","Navy Wool","Camel Hair"],
    shirts:      ["Egyptian Cotton","Irish Linen","100% Twill","Fine Poplin","Merino Flannel"],
    trousers:    ["Wool Blend","Cotton Stretch","Italian Wool","Interlock","Fine Worsted"],
    shoes:       ["Full-grain Leather","Calfskin","Suede Leather","Burnished Calf","Chelsea Leather"],
    accessories: ["Full-grain Leather","Lambswool","Pure Silk","Saffiano Leather","Sterling Silver"],
  };

  const categories = Object.keys(names);
  const products = [];
  let id = (branchId - 1) * 100 + 1;

  // 4 items from each category = 24 total
  categories.forEach((cat, ci) => {
    for (let i = 0; i < 4; i++) {
      const idx = (branchId + i + ci) % 5;
      const priceBase = prices[cat][idx];
      const priceVariant = priceBase + (branchId * 10) + (i * 20);
      products.push({
        id: id++,
        name: names[cat][idx],
        price: priceVariant.toLocaleString("ru-RU") + " 000",
        tag: String(id - 1).padStart(3, "0"),
        category: cat,
        material: materials[cat][idx],
        img: IMG[cat][idx],
        isNew: (id % 5 === 0),
        isBestSeller: (id % 7 === 0),
      });
    }
  });
  return products;
}

const ALL_BRANCH_PRODUCTS = {};
[1,2,3,4,5].forEach(bid => { ALL_BRANCH_PRODUCTS[bid] = makeBranchProducts(bid); });

const CATEGORY_LABELS = {
  blazers: "Blazerlar",
  coats: "Palto",
  shirts: "Ko'ylaklar",
  trousers: "Shim",
  shoes: "Oyoq kiyim",
  accessories: "Aksessuarlar",
};

/* ─── OTHER DATA ─────────────────────────────────────── */
const WORKERS = [
  { name:"Jasur Karimov",    role:"Senior Stylist",      img:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=90" },
  { name:"Bobur Yusupov",    role:"Brand Manager",       img:"https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=90" },
  { name:"Mirzo Toshmatov",  role:"Design Lead",         img:"https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&q=90" },
  { name:"Sherzod Holmatov", role:"Store Director",      img:"https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=90" },
  { name:"Doniyor Rashidov", role:"Visual Merchandiser", img:"https://images.unsplash.com/photo-1463453091185-61582044d556?w=600&q=90" },
  { name:"Ulugbek Nazarov",  role:"Tailor Master",       img:"https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=600&q=90" },
];
const BRANCHES = [
  { id:1, city:"Toshkent",  name:"Toshkent Markaz",    addr:"Amir Temur ko'chasi, 15",  phone:"+998 71 123 45 67", lat:41.2995, lng:69.2401, img:"https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=900&q=90" },
  { id:2, city:"Samarqand", name:"Samarqand Filiali",   addr:"Registon ko'chasi, 8",    phone:"+998 66 234 56 78", lat:39.6542, lng:66.9597, img:"https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=900&q=90" },
  { id:3, city:"Buxoro",    name:"Buxoro Filiali",      addr:"Lyabi-Hovuz, 3",          phone:"+998 65 345 67 89", lat:39.7747, lng:64.4286, img:"https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=900&q=90" },
  { id:4, city:"Namangan",  name:"Namangan Filiali",    addr:"Mustaqillik ko'chasi, 22",phone:"+998 69 456 78 90", lat:40.9983, lng:71.6726, img:"https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=90" },
  { id:5, city:"Andijon",   name:"Andijon Filiali",     addr:"Bobur ko'chasi, 11",      phone:"+998 74 567 89 01", lat:40.7829, lng:72.3442, img:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=90" },
];
const NAV_LINKS = [["#products","Mahsulotlar"],["#workers","Jamoa"],["#location","Joylashuv"],["#branches","Filiallar"]];

/* ─── HOOKS ─────────────────────────────────────────── */
function useWindowWidth() {
  const [w, setW] = useState(() => typeof window !== "undefined" ? window.innerWidth : 1200);
  useEffect(() => {
    const fn = () => setW(window.innerWidth);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return w;
}
function useTyping(text, speed, active) {
  const [out, setOut] = useState(""); const [done, setDone] = useState(false);
  useEffect(() => {
    if (!active) return; setOut(""); setDone(false); let i = 0;
    const iv = setInterval(() => { i++; setOut(text.slice(0,i)); if(i>=text.length){clearInterval(iv);setDone(true);} }, speed);
    return () => clearInterval(iv);
  }, [active]);
  return { out, done };
}
function useCount(target) {
  const [v, setV] = useState(0); const ref = useRef(); const go = useRef(false);
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !go.current) {
        go.current = true; let c = 0; const steps = 60; const inc = target/steps;
        const iv = setInterval(() => { c+=inc; if(c>=target){setV(target);clearInterval(iv);}else setV(Math.floor(c)); }, 2000/steps);
      }
    });
    if (ref.current) ob.observe(ref.current); return () => ob.disconnect();
  }, [target]);
  return { v, ref };
}
function N({ n, s="" }) { const { v, ref } = useCount(n); return <span ref={ref}>{v.toLocaleString()}{s}</span>; }

/* ─── LEAFLET MAP ───────────────────────────────────── */
function LeafletMap({ activeId, onSelect }) {
  const el = useRef(null); const map = useRef(null);
  useEffect(() => {
    if (map.current) return;
    if (!document.getElementById("lf-css")) {
      const l = document.createElement("link");
      l.id="lf-css"; l.rel="stylesheet";
      l.href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css";
      document.head.appendChild(l);
    }
    const s = document.createElement("script");
    s.src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js";
    s.onload = () => {
      const L = window.L;
      const m = L.map(el.current, { center:[41,63.5], zoom:6, zoomControl:false, attributionControl:false });
      map.current = m;
      L.control.zoom({ position:"bottomright" }).addTo(m);
      L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",{ maxZoom:19 }).addTo(m);
      BRANCHES.forEach(b => {
        const icon = L.divIcon({
          className:"",
          html:`<div style="width:14px;height:14px;border-radius:50%;background:#E8E0D0;border:2px solid #0E0D0B;box-shadow:0 0 0 1px #E8E0D0,0 4px 16px rgba(0,0,0,0.8);cursor:pointer;"></div>`,
          iconSize:[14,14], iconAnchor:[7,7],
        });
        L.marker([b.lat,b.lng],{icon}).addTo(m).on("click",()=>onSelect(b.id));
      });
    };
    document.head.appendChild(s);
    return () => { if(map.current){ map.current.remove(); map.current=null; } };
  }, []);
  useEffect(() => {
    if (!map.current || !activeId) return;
    const b = BRANCHES.find(x=>x.id===activeId);
    if (b) map.current.flyTo([b.lat,b.lng], 12, { duration:1.4 });
  }, [activeId]);
  return <div ref={el} style={{ width:"100%", height:"100%", minHeight:"340px" }} />;
}

/* ─── PRODUCT CARD ──────────────────────────────────── */
function ProductCard({ p, isMob }) {
  const [hovered, setHovered] = useState(false);
  const [wished, setWished] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position:"relative", background:"#0A0907",
        cursor:"pointer", overflow:"hidden",
        border:"1px solid rgba(232,224,208,0.05)",
        transition:"border-color 0.3s",
        borderColor: hovered ? "rgba(232,224,208,0.14)" : "rgba(232,224,208,0.05)",
      }}
    >
      {/* image */}
      <div style={{ position:"relative", overflow:"hidden", aspectRatio:"3/4" }}>
        <img src={p.img} alt={p.name} loading="lazy" style={{
          width:"100%", height:"100%", objectFit:"cover", display:"block",
          filter: hovered ? "brightness(0.72)" : "brightness(0.56)",
          transform: hovered ? "scale(1.06)" : "scale(1)",
          transition:"transform 0.7s ease, filter 0.5s ease",
        }}/>

        {/* gradient overlay */}
        <div style={{
          position:"absolute", inset:0,
          background:"linear-gradient(to top, rgba(10,9,7,0.95) 0%, rgba(10,9,7,0.1) 55%)",
        }}/>

        {/* badges */}
        <div style={{ position:"absolute", top:"10px", left:"10px", display:"flex", gap:"5px", flexWrap:"wrap" }}>
          {p.isNew && (
            <span style={{
              background:"#E8E0D0", color:"#0E0D0B",
              fontSize:"0.34rem", letterSpacing:"0.28em",
              padding:"3px 7px", textTransform:"uppercase", fontWeight:600,
            }}>Yangi</span>
          )}
          {p.isBestSeller && (
            <span style={{
              border:"1px solid rgba(232,224,208,0.4)", color:"rgba(232,224,208,0.7)",
              fontSize:"0.34rem", letterSpacing:"0.22em",
              padding:"3px 7px", textTransform:"uppercase",
            }}>Top</span>
          )}
        </div>

        {/* wishlist */}
        <button onClick={(e) => { e.stopPropagation(); setWished(w=>!w); }} style={{
          position:"absolute", top:"10px", right:"10px",
          background:"rgba(14,13,11,0.6)", border:"1px solid rgba(232,224,208,0.1)",
          color: wished ? "#E8E0D0" : "rgba(232,224,208,0.3)",
          width:"30px", height:"30px",
          display:"flex", alignItems:"center", justifyContent:"center",
          cursor:"pointer", fontSize:"0.7rem",
          backdropFilter:"blur(4px)",
          transition:"all 0.25s",
          opacity: hovered ? 1 : 0,
        }}>
          {wished ? "♥" : "♡"}
        </button>

        {/* tag */}
        <span style={{
          position:"absolute", bottom:"10px", right:"10px",
          fontSize:"0.36rem", letterSpacing:"0.26em",
          color:"rgba(232,224,208,0.22)",
        }}>№{p.tag}</span>

        {/* hover CTA */}
        <div style={{
          position:"absolute", bottom:0, left:0, right:0,
          background:"#E8E0D0", color:"#0E0D0B",
          padding:"11px", textAlign:"center",
          fontSize:"0.42rem", letterSpacing:"0.3em",
          textTransform:"uppercase", fontWeight:600,
          fontFamily:"'Montserrat',sans-serif",
          transform: hovered ? "translateY(0)" : "translateY(100%)",
          transition:"transform 0.32s ease",
        }}>
          Buyurtma Berish →
        </div>
      </div>

      {/* info */}
      <div style={{ padding: isMob ? "10px 10px 12px" : "12px 14px 16px" }}>
        <span style={{
          fontSize:"0.36rem", letterSpacing:"0.3em", textTransform:"uppercase",
          color:"rgba(232,224,208,0.22)", display:"block", marginBottom:"4px"
        }}>{p.material}</span>
        <span style={{
          fontFamily:"'EB Garamond',serif",
          fontSize: isMob ? "0.92rem" : "1.05rem",
          color:"#E8E0D0", display:"block",
          lineHeight:1.1, marginBottom:"6px",
        }}>{p.name}</span>
        <span style={{
          fontFamily:"'EB Garamond',serif",
          fontSize:"0.88rem",
          color:"rgba(232,224,208,0.55)",
          letterSpacing:"0.04em",
        }}>{p.price} <span style={{fontSize:"0.55rem",color:"rgba(232,224,208,0.3)"}}>so'm</span></span>
      </div>
    </div>
  );
}

/* ─── 3D CSS ICON ────────────────────────────────────── */
function Icon3D({ type, size = 36 }) {
  const s = size;
  const icons = {
    blazer: (
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
        <defs>
          <linearGradient id="ig1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#D4C9B0"/>
            <stop offset="100%" stopColor="#8A7F6A"/>
          </linearGradient>
          <linearGradient id="ig1s" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6B6255"/>
            <stop offset="100%" stopColor="#3A342C"/>
          </linearGradient>
        </defs>
        <path d="M8 10 L20 7 L32 10 L36 32 L28 32 L20 28 L12 32 L4 32 Z" fill="url(#ig1)" filter="drop-shadow(0 4px 8px rgba(0,0,0,0.6))"/>
        <path d="M20 7 L32 10 L36 32 L28 32 L20 28 Z" fill="url(#ig1s)" opacity="0.7"/>
        <path d="M20 7 L20 28 M20 10 Q16 14 15 18" stroke="rgba(232,224,208,0.3)" strokeWidth="0.8" fill="none"/>
        <circle cx="21" cy="16" r="1.2" fill="rgba(232,224,208,0.5)"/>
        <circle cx="21" cy="20" r="1.2" fill="rgba(232,224,208,0.5)"/>
      </svg>
    ),
    coat: (
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
        <defs>
          <linearGradient id="ig2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C8BCA0"/>
            <stop offset="100%" stopColor="#7A7060"/>
          </linearGradient>
          <linearGradient id="ig2s" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5A5248"/>
            <stop offset="100%" stopColor="#2E2820"/>
          </linearGradient>
        </defs>
        <path d="M6 8 L14 5 L20 8 L26 5 L34 8 L36 36 L4 36 Z" fill="url(#ig2)" filter="drop-shadow(0 5px 10px rgba(0,0,0,0.7))"/>
        <path d="M20 8 L26 5 L34 8 L36 36 L20 36 Z" fill="url(#ig2s)" opacity="0.65"/>
        <path d="M14 5 Q12 12 12 20 M26 5 Q28 12 28 20" stroke="rgba(232,224,208,0.25)" strokeWidth="0.8" fill="none"/>
        <path d="M20 8 L20 36" stroke="rgba(232,224,208,0.2)" strokeWidth="0.6" strokeDasharray="2,2"/>
        <rect x="17" y="14" width="6" height="1.5" rx="0.5" fill="rgba(232,224,208,0.4)"/>
        <rect x="17" y="18" width="6" height="1.5" rx="0.5" fill="rgba(232,224,208,0.4)"/>
        <rect x="17" y="22" width="6" height="1.5" rx="0.5" fill="rgba(232,224,208,0.4)"/>
      </svg>
    ),
    shirt: (
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
        <defs>
          <linearGradient id="ig3" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E8E0D0"/>
            <stop offset="100%" stopColor="#B8AE98"/>
          </linearGradient>
          <linearGradient id="ig3s" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9A9082"/>
            <stop offset="100%" stopColor="#6A6258"/>
          </linearGradient>
        </defs>
        <path d="M12 4 L6 10 L10 14 L10 36 L30 36 L30 14 L34 10 L28 4 L22 8 L18 8 Z" fill="url(#ig3)" filter="drop-shadow(0 4px 8px rgba(0,0,0,0.55))"/>
        <path d="M20 4 L28 4 L34 10 L30 14 L30 36 L20 36 Z" fill="url(#ig3s)" opacity="0.5"/>
        <path d="M18 8 L22 8 L22 14 L20 16 L18 14 Z" fill="rgba(200,195,180,0.6)"/>
        <circle cx="20" cy="20" r="1" fill="rgba(100,90,75,0.6)"/>
        <circle cx="20" cy="24" r="1" fill="rgba(100,90,75,0.6)"/>
        <circle cx="20" cy="28" r="1" fill="rgba(100,90,75,0.6)"/>
      </svg>
    ),
    trousers: (
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
        <defs>
          <linearGradient id="ig4" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#B0A890"/>
            <stop offset="100%" stopColor="#706858"/>
          </linearGradient>
          <linearGradient id="ig4s" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#504840"/>
            <stop offset="100%" stopColor="#302820"/>
          </linearGradient>
        </defs>
        <path d="M8 4 L32 4 L32 10 L24 12 L22 38 L18 38 L16 12 L8 10 Z" fill="url(#ig4)" filter="drop-shadow(0 4px 8px rgba(0,0,0,0.6))"/>
        <path d="M20 4 L32 4 L32 10 L24 12 L22 38 L20 38 Z" fill="url(#ig4s)" opacity="0.6"/>
        <path d="M8 8 L32 8" stroke="rgba(232,224,208,0.25)" strokeWidth="0.8"/>
        <path d="M10 6 L12 6" stroke="rgba(232,224,208,0.4)" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M14 6 L16 6" stroke="rgba(232,224,208,0.4)" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    shoes: (
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
        <defs>
          <linearGradient id="ig5" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#A89880"/>
            <stop offset="100%" stopColor="#5A4A38"/>
          </linearGradient>
          <linearGradient id="ig5s" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3A2E20"/>
            <stop offset="100%" stopColor="#241C12"/>
          </linearGradient>
        </defs>
        <ellipse cx="22" cy="31" rx="16" ry="4" fill="rgba(0,0,0,0.4)"/>
        <path d="M6 24 Q6 16 12 14 L22 12 L30 10 Q36 10 36 17 L36 24 Q36 28 32 29 L8 29 Q6 28 6 24 Z" fill="url(#ig5)" filter="drop-shadow(0 5px 10px rgba(0,0,0,0.7))"/>
        <path d="M20 12 L30 10 Q36 10 36 17 L36 24 Q36 28 32 29 L20 29 Z" fill="url(#ig5s)" opacity="0.7"/>
        <path d="M8 20 Q14 18 22 18 Q28 18 34 20" stroke="rgba(232,224,208,0.2)" strokeWidth="0.7" fill="none"/>
        <path d="M12 24 L30 24" stroke="rgba(232,224,208,0.15)" strokeWidth="0.5" strokeDasharray="2,2"/>
      </svg>
    ),
    accessories: (
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
        <defs>
          <linearGradient id="ig6" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C8A850"/>
            <stop offset="100%" stopColor="#7A6428"/>
          </linearGradient>
          <linearGradient id="ig6s" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#9A7830"/>
            <stop offset="100%" stopColor="#4A3A10"/>
          </linearGradient>
        </defs>
        <rect x="6" y="16" width="28" height="10" rx="2" fill="url(#ig6)" filter="drop-shadow(0 4px 8px rgba(0,0,0,0.6))"/>
        <rect x="20" y="16" width="14" height="10" rx="0" fill="url(#ig6s)" opacity="0.65"/>
        <rect x="15" y="13" width="10" height="4" rx="1" fill="url(#ig6)"/>
        <rect x="20" y="13" width="5" height="4" rx="0" fill="url(#ig6s)" opacity="0.6"/>
        <rect x="18" y="19" width="4" height="4" rx="1" fill="rgba(200,168,80,0.8)" stroke="rgba(0,0,0,0.3)" strokeWidth="0.5"/>
        <path d="M8 21 L15 21 M25 21 L34 21" stroke="rgba(255,255,255,0.2)" strokeWidth="0.6"/>
      </svg>
    ),
    clock: (
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
        <defs>
          <radialGradient id="cg1" cx="40%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#3A3832"/>
            <stop offset="100%" stopColor="#181614"/>
          </radialGradient>
        </defs>
        <circle cx="20" cy="20" r="15" fill="url(#cg1)" filter="drop-shadow(0 4px 10px rgba(0,0,0,0.8))"/>
        <circle cx="20" cy="20" r="14" fill="none" stroke="rgba(232,224,208,0.15)" strokeWidth="0.5"/>
        <circle cx="20" cy="20" r="12" fill="none" stroke="rgba(232,224,208,0.06)" strokeWidth="0.3"/>
        {[0,30,60,90,120,150,180,210,240,270,300,330].map((deg,i) => {
          const rad = (deg - 90) * Math.PI / 180;
          const r1 = i%3===0 ? 9 : 10.5; const r2 = 12;
          return <line key={deg}
            x1={20 + r1*Math.cos(rad)} y1={20 + r1*Math.sin(rad)}
            x2={20 + r2*Math.cos(rad)} y2={20 + r2*Math.sin(rad)}
            stroke={i%3===0 ? "rgba(232,224,208,0.5)" : "rgba(232,224,208,0.2)"}
            strokeWidth={i%3===0 ? 1 : 0.5}
          />;
        })}
        <line x1="20" y1="20" x2="20" y2="11" stroke="#E8E0D0" strokeWidth="1.2" strokeLinecap="round"/>
        <line x1="20" y1="20" x2="26" y2="22" stroke="rgba(232,224,208,0.7)" strokeWidth="1" strokeLinecap="round"/>
        <circle cx="20" cy="20" r="1.5" fill="#E8E0D0"/>
      </svg>
    ),
    pin: (
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
        <defs>
          <radialGradient id="pg1" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#C8A080"/>
            <stop offset="100%" stopColor="#6A4030"/>
          </radialGradient>
        </defs>
        <path d="M20 4 C13 4 8 9 8 15 C8 23 20 36 20 36 C20 36 32 23 32 15 C32 9 27 4 20 4 Z" fill="url(#pg1)" filter="drop-shadow(0 5px 10px rgba(0,0,0,0.7))"/>
        <path d="M20 4 C27 4 32 9 32 15 C32 23 20 36 20 36 L20 4 Z" fill="rgba(0,0,0,0.25)"/>
        <circle cx="20" cy="15" r="4.5" fill="rgba(232,224,208,0.9)" filter="drop-shadow(0 1px 3px rgba(0,0,0,0.4))"/>
        <circle cx="18.5" cy="13.5" r="1.5" fill="rgba(255,255,255,0.7)"/>
      </svg>
    ),
    phone: (
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
        <defs>
          <linearGradient id="phg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#484038"/>
            <stop offset="100%" stopColor="#201C18"/>
          </linearGradient>
        </defs>
        <rect x="11" y="5" width="18" height="30" rx="3" fill="url(#phg)" filter="drop-shadow(0 5px 10px rgba(0,0,0,0.7))"/>
        <rect x="12" y="6" width="9" height="28" rx="1" fill="rgba(255,255,255,0.04)"/>
        <rect x="13" y="9" width="14" height="19" rx="1" fill="rgba(100,160,200,0.15)" stroke="rgba(232,224,208,0.1)" strokeWidth="0.4"/>
        <rect x="17" y="7" width="6" height="1" rx="0.5" fill="rgba(232,224,208,0.25)"/>
        <circle cx="20" cy="31" r="1.5" fill="rgba(232,224,208,0.3)"/>
      </svg>
    ),
  };
  return icons[type] || null;
}

/* ─── WORKING HOURS WIDGET ──────────────────────────── */
function WorkingHoursWidget({ branchId, isMob }) {
  const wh = WORKING_HOURS[branchId];
  // JS getDay: 0=Sun,1=Mon..6=Sat → map to our index 0=Mon..6=Sun
  const jsDay = new Date().getDay();
  const todayIdx = jsDay === 0 ? 6 : jsDay - 1;

  // parse hour string to number for current time check
  const nowH = new Date().getHours() + new Date().getMinutes() / 60;
  const todaySched = wh.schedule[todayIdx];
  const parseH = (s) => { if (!s) return 0; const [h,m] = s.split(":").map(Number); return h + m/60; };
  const isOpenNow = todaySched && nowH >= parseH(todaySched.open) && nowH < parseH(todaySched.close);

  return (
    <div style={{
      background:"rgba(14,13,11,0.7)",
      border:"1px solid rgba(232,224,208,0.08)",
      backdropFilter:"blur(12px)",
      padding: isMob ? "16px" : "20px 24px",
    }}>
      {/* header */}
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"16px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
          <Icon3D type="clock" size={28}/>
          <span style={{ fontSize:"0.42rem", letterSpacing:"0.38em", textTransform:"uppercase", color:"rgba(232,224,208,0.4)" }}>
            Ish Vaqtlari
          </span>
        </div>
        <div style={{
          display:"flex", alignItems:"center", gap:"6px",
          padding:"4px 10px",
          background: isOpenNow ? "rgba(80,160,80,0.12)" : "rgba(160,60,60,0.12)",
          border:`1px solid ${isOpenNow ? "rgba(80,200,80,0.2)" : "rgba(200,60,60,0.2)"}`,
        }}>
          <span style={{
            width:"5px", height:"5px", borderRadius:"50%",
            background: isOpenNow ? "#6dcc6d" : "#cc6d6d",
            boxShadow: isOpenNow ? "0 0 6px rgba(109,204,109,0.7)" : "none",
          }}/>
          <span style={{
            fontSize:"0.38rem", letterSpacing:"0.24em", textTransform:"uppercase",
            color: isOpenNow ? "rgba(109,204,109,0.9)" : "rgba(204,109,109,0.9)",
          }}>
            {isOpenNow ? "Ochiq" : "Yopiq"}
          </span>
        </div>
      </div>

      {/* day-by-day grid */}
      <div style={{ display:"flex", flexDirection:"column", gap:"2px" }}>
        {DAYS.map((d, i) => {
          const sched = wh.schedule[i];
          const isToday = i === todayIdx;
          return (
            <div key={d} style={{
              display:"grid",
              gridTemplateColumns:"32px 1fr auto",
              alignItems:"center",
              padding:"7px 10px",
              background: isToday ? "rgba(232,224,208,0.06)" : "transparent",
              borderLeft: isToday ? "2px solid rgba(232,224,208,0.35)" : "2px solid transparent",
              gap:"10px",
            }}>
              <span style={{
                fontSize:"0.4rem", letterSpacing:"0.22em", textTransform:"uppercase",
                color: isToday ? "#E8E0D0" : "rgba(232,224,208,0.3)",
                fontWeight: isToday ? 600 : 400,
              }}>{d}</span>
              <span style={{
                fontSize:"0.38rem", letterSpacing:"0.1em",
                color: isToday ? "rgba(232,224,208,0.5)" : "rgba(232,224,208,0.18)",
                overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap",
              }}>{DAYS_FULL[i]}</span>
              {sched ? (
                <span style={{
                  fontSize:"0.45rem", letterSpacing:"0.06em",
                  color: isToday ? "#E8E0D0" : "rgba(232,224,208,0.45)",
                  whiteSpace:"nowrap", fontFamily:"'EB Garamond',serif", fontSize:"0.78rem",
                }}>
                  {sched.open} – {sched.close}
                </span>
              ) : (
                <span style={{
                  fontSize:"0.38rem", letterSpacing:"0.2em", textTransform:"uppercase",
                  color:"rgba(200,60,60,0.6)",
                }}>Yopiq</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── PRODUCTS SECTION ───────────────────────────────── */
function ProductsSection({ isMob, isTab }) {
  const [activeBranch, setActiveBranch] = useState(1);
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [visibleCount, setVisibleCount] = useState(12);
  const [transitioning, setTransitioning] = useState(false);
  const [showHours, setShowHours] = useState(false);

  const branch = BRANCHES.find(b => b.id === activeBranch);
  const hours  = WORKING_HOURS[activeBranch];
  const allProducts = ALL_BRANCH_PRODUCTS[activeBranch];

  const categories = ["all", ...Object.keys(CATEGORY_LABELS)];

  let filtered = activeCategory === "all"
    ? allProducts
    : allProducts.filter(p => p.category === activeCategory);

  if (sortBy === "price-asc") filtered = [...filtered].sort((a,b) => parseInt(a.price.replace(/\D/g,"")) - parseInt(b.price.replace(/\D/g,"")));
  if (sortBy === "price-desc") filtered = [...filtered].sort((a,b) => parseInt(b.price.replace(/\D/g,"")) - parseInt(a.price.replace(/\D/g,"")));
  if (sortBy === "new") filtered = [...filtered].filter(p => p.isNew).concat(filtered.filter(p => !p.isNew));

  const shown = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const switchBranch = (id) => {
    if (id === activeBranch) return;
    setTransitioning(true);
    setTimeout(() => {
      setActiveBranch(id);
      setActiveCategory("all");
      setVisibleCount(12);
      setShowHours(false);
      setTransitioning(false);
    }, 300);
  };

  const cols = isMob ? 2 : isTab ? 3 : 4;
  const CAT_ICONS = { all:"blazer", blazers:"blazer", coats:"coat", shirts:"shirt", trousers:"trousers", shoes:"shoes", accessories:"accessories" };

  // today open/close for status badge
  const jsDay = new Date().getDay();
  const todayIdx = jsDay === 0 ? 6 : jsDay - 1;
  const todaySched = hours.schedule[todayIdx];
  const nowH = new Date().getHours() + new Date().getMinutes()/60;
  const parseH = (s) => { if(!s) return 0; const [h,m] = s.split(":").map(Number); return h+m/60; };
  const isOpenNow = todaySched && nowH >= parseH(todaySched.open) && nowH < parseH(todaySched.close);

  return (
    <section id="products" style={{ background:"#0E0D0B" }}>
      <style>{`
        .cat-btn { transition: all 0.22s ease; }
        .cat-btn:hover .cat-icon-wrap { transform: translateY(-3px) scale(1.08); }
        .branch-tab:hover { background: rgba(232,224,208,0.03) !important; }
        .hours-toggle:hover { border-color: rgba(232,224,208,0.3) !important; color: rgba(232,224,208,0.7) !important; }
      `}</style>

      {/* ══ SECTION HEADING ══ */}
      <div style={{ padding: isMob ? "56px 16px 0" : "96px 48px 0", borderBottom:"1px solid rgba(232,224,208,0.07)" }}>
        <div style={{ maxWidth:"1400px", margin:"0 auto" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", flexWrap:"wrap", gap:"16px", marginBottom:"44px" }}>
            <div>
              <span style={{ fontSize:"0.42rem", letterSpacing:"0.52em", textTransform:"uppercase", color:"rgba(232,224,208,0.2)", display:"block", marginBottom:"14px" }}>
                — Kollekciya 2024
              </span>
              <h2 style={{ fontFamily:"'EB Garamond',serif", fontSize:"clamp(2.4rem,6vw,5.5rem)", fontWeight:400, color:"#E8E0D0", lineHeight:0.88 }}>
                Filial<br/><em style={{fontStyle:"italic"}}>Mahsulotlari</em>
              </h2>
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:"12px", flexWrap:"wrap" }}>
              {/* open/close badge */}
              <div style={{
                display:"flex", alignItems:"center", gap:"7px", padding:"7px 14px",
                border:`1px solid ${isOpenNow ? "rgba(80,200,80,0.2)" : "rgba(200,60,60,0.2)"}`,
                background: isOpenNow ? "rgba(80,160,80,0.07)" : "rgba(160,60,60,0.07)",
              }}>
                <span style={{ width:"6px", height:"6px", borderRadius:"50%", background: isOpenNow ? "#6dcc6d" : "#cc6d6d", boxShadow: isOpenNow ? "0 0 8px rgba(109,204,109,0.7)" : "none" }}/>
                <span style={{ fontSize:"0.4rem", letterSpacing:"0.26em", textTransform:"uppercase", color: isOpenNow ? "rgba(109,204,109,0.9)" : "rgba(204,109,109,0.9)" }}>
                  {isOpenNow ? "Hozir Ochiq" : "Hozir Yopiq"}
                </span>
              </div>
              {/* toggle hours button */}
              <button className="hours-toggle" onClick={()=>setShowHours(h=>!h)} style={{
                background:"transparent", border:"1px solid rgba(232,224,208,0.12)",
                color:"rgba(232,224,208,0.4)", padding:"7px 16px",
                fontSize:"0.4rem", letterSpacing:"0.28em", textTransform:"uppercase",
                fontFamily:"'Montserrat',sans-serif", cursor:"pointer",
                display:"flex", alignItems:"center", gap:"7px",
                transition:"all 0.25s",
              }}>
                <Icon3D type="clock" size={16}/>
                {showHours ? "Yopish" : "Vaqtlar"}
              </button>
            </div>
          </div>

          {/* ── BRANCH TABS ── */}
          <div style={{ display:"flex", overflowX:"auto", scrollbarWidth:"none", marginBottom:"-1px" }}>
            {BRANCHES.map(b => (
              <button key={b.id} className="branch-tab" onClick={() => switchBranch(b.id)} style={{
                flexShrink:0, padding: isMob ? "12px 14px" : "14px 26px",
                background:"none", border:"none", cursor:"pointer",
                borderBottom: activeBranch === b.id ? "2px solid #E8E0D0" : "2px solid transparent",
                display:"flex", flexDirection:"column", alignItems:"center", gap:"3px",
                transition:"all 0.25s",
              }}>
                <span style={{
                  fontFamily:"'EB Garamond',serif", fontSize: isMob ? "0.9rem" : "1.08rem",
                  color: activeBranch === b.id ? "#E8E0D0" : "rgba(232,224,208,0.3)",
                  transition:"color 0.25s", lineHeight:1, whiteSpace:"nowrap",
                }}>{b.city}</span>
                {!isMob && (
                  <span style={{
                    fontSize:"0.34rem", letterSpacing:"0.18em", textTransform:"uppercase",
                    color: activeBranch === b.id ? "rgba(232,224,208,0.38)" : "rgba(232,224,208,0.13)",
                    whiteSpace:"nowrap",
                  }}>{b.name}</span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ══ WORKING HOURS PANEL (collapsible) ══ */}
      <div style={{
        maxWidth:"1400px", margin:"0 auto",
        padding: showHours ? (isMob ? "20px 16px" : "24px 48px") : "0",
        height: showHours ? "auto" : "0",
        overflow:"hidden",
        opacity: showHours ? 1 : 0,
        transition:"opacity 0.3s ease, padding 0.3s ease",
        borderBottom: showHours ? "1px solid rgba(232,224,208,0.07)" : "none",
      }}>
        <div style={{
          display:"grid",
          gridTemplateColumns: isMob ? "1fr" : isTab ? "1fr 1fr" : "repeat(5,1fr)",
          gap:"8px",
        }}>
          {BRANCHES.map(b => (
            <div key={b.id} style={{
              border: activeBranch === b.id ? "1px solid rgba(232,224,208,0.18)" : "1px solid rgba(232,224,208,0.06)",
              background: activeBranch === b.id ? "rgba(232,224,208,0.03)" : "transparent",
              transition:"all 0.3s",
              cursor:"pointer",
            }} onClick={() => switchBranch(b.id)}>
              {/* branch header */}
              <div style={{ padding:"12px 14px 8px", borderBottom:"1px solid rgba(232,224,208,0.06)", display:"flex", alignItems:"center", gap:"8px" }}>
                <Icon3D type="pin" size={20}/>
                <div>
                  <div style={{ fontFamily:"'EB Garamond',serif", fontSize:"0.9rem", color: activeBranch === b.id ? "#E8E0D0" : "rgba(232,224,208,0.5)", lineHeight:1 }}>{b.city}</div>
                  <div style={{ fontSize:"0.36rem", letterSpacing:"0.1em", color:"rgba(232,224,208,0.2)", marginTop:"2px" }}>{b.addr}</div>
                </div>
              </div>
              {/* mini schedule */}
              <div style={{ padding:"8px 14px 10px" }}>
                {DAYS.map((d, i) => {
                  const sched = WORKING_HOURS[b.id].schedule[i];
                  const jsDay = new Date().getDay();
                  const todayI = jsDay === 0 ? 6 : jsDay - 1;
                  const isToday = i === todayI;
                  return (
                    <div key={d} style={{
                      display:"grid", gridTemplateColumns:"20px 1fr auto",
                      gap:"6px", alignItems:"center",
                      padding:"3px 4px",
                      background: isToday ? "rgba(232,224,208,0.05)" : "transparent",
                      borderLeft: isToday ? "1px solid rgba(232,224,208,0.25)" : "1px solid transparent",
                    }}>
                      <span style={{ fontSize:"0.36rem", letterSpacing:"0.16em", textTransform:"uppercase", color: isToday ? "#E8E0D0" : "rgba(232,224,208,0.25)", fontWeight: isToday ? 600 : 400 }}>{d}</span>
                      <span/>
                      {sched ? (
                        <span style={{ fontSize:"0.44rem", color: isToday ? "rgba(232,224,208,0.9)" : "rgba(232,224,208,0.35)", whiteSpace:"nowrap", fontFamily:"'EB Garamond',serif" }}>
                          {sched.open}–{sched.close}
                        </span>
                      ) : (
                        <span style={{ fontSize:"0.34rem", letterSpacing:"0.16em", textTransform:"uppercase", color:"rgba(200,60,60,0.55)" }}>Yopiq</span>
                      )}
                    </div>
                  );
                })}
                <div style={{ marginTop:"8px", display:"flex", alignItems:"center", gap:"6px" }}>
                  <Icon3D type="phone" size={14}/>
                  <span style={{ fontSize:"0.38rem", color:"rgba(232,224,208,0.25)", letterSpacing:"0.04em" }}>{b.phone}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ══ BRANCH INFO BAR ══ */}
      <div style={{
        borderBottom:"1px solid rgba(232,224,208,0.07)", background:"rgba(232,224,208,0.012)",
        opacity: transitioning ? 0 : 1, transition:"opacity 0.3s",
      }}>
        <div style={{
          maxWidth:"1400px", margin:"0 auto", padding: isMob ? "12px 16px" : "12px 48px",
          display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:"12px",
        }}>
          <div style={{ display:"flex", alignItems:"center", gap:"18px", flexWrap:"wrap" }}>
            <div style={{ display:"flex", alignItems:"center", gap:"7px" }}>
              <Icon3D type="pin" size={18}/>
              <span style={{ fontSize:"0.5rem", color:"rgba(232,224,208,0.42)", letterSpacing:"0.04em" }}>{branch.addr}</span>
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:"7px" }}>
              <Icon3D type="phone" size={18}/>
              <span style={{ fontSize:"0.5rem", color:"rgba(232,224,208,0.42)", letterSpacing:"0.04em" }}>{branch.phone}</span>
            </div>
            {todaySched && (
              <div style={{ display:"flex", alignItems:"center", gap:"7px" }}>
                <Icon3D type="clock" size={18}/>
                <span style={{ fontSize:"0.5rem", color:"rgba(232,224,208,0.42)", letterSpacing:"0.04em" }}>
                  Bugun: {todaySched.open} – {todaySched.close}
                </span>
              </div>
            )}
          </div>
          <span style={{ fontSize:"0.42rem", letterSpacing:"0.3em", textTransform:"uppercase", color:"rgba(232,224,208,0.18)" }}>
            {filtered.length} ta mahsulot
          </span>
        </div>
      </div>

      {/* ══ CATEGORY FILTERS with 3D ICONS ══ */}
      <div style={{
        borderBottom:"1px solid rgba(232,224,208,0.07)",
        position:"sticky", top: isMob ? "58px" : "66px",
        zIndex:100, background:"rgba(14,13,11,0.97)", backdropFilter:"blur(12px)",
      }}>
        <div style={{ maxWidth:"1400px", margin:"0 auto", padding: isMob ? "0 6px" : "0 48px", display:"flex", alignItems:"stretch", justifyContent:"space-between" }}>
          <div style={{ display:"flex", overflowX:"auto", scrollbarWidth:"none", flex:1 }}>
            {(["all", ...Object.keys(CATEGORY_LABELS)]).map(cat => {
              const isActive = activeCategory === cat;
              return (
                <button key={cat} className="cat-btn" onClick={() => { setActiveCategory(cat); setVisibleCount(12); }} style={{
                  flexShrink:0, padding: isMob ? "10px 10px" : "12px 18px",
                  background:"none", border:"none", cursor:"pointer",
                  borderBottom: isActive ? "1px solid #E8E0D0" : "1px solid transparent",
                  display:"flex", flexDirection:"column", alignItems:"center", gap:"5px",
                  marginBottom:"-1px",
                }}>
                  <div className="cat-icon-wrap" style={{
                    transition:"transform 0.3s ease",
                    filter: isActive ? "none" : "grayscale(0.6) brightness(0.5)",
                  }}>
                    <Icon3D type={CAT_ICONS[cat]} size={isMob ? 22 : 28}/>
                  </div>
                  <span style={{
                    fontSize:"0.36rem", letterSpacing:"0.22em", textTransform:"uppercase",
                    color: isActive ? "#E8E0D0" : "rgba(232,224,208,0.28)",
                    whiteSpace:"nowrap", transition:"color 0.2s",
                  }}>
                    {cat === "all" ? "Hammasi" : CATEGORY_LABELS[cat]}
                  </span>
                </button>
              );
            })}
          </div>
          {!isMob && (
            <div style={{ flexShrink:0, display:"flex", alignItems:"center", paddingLeft:"16px", borderLeft:"1px solid rgba(232,224,208,0.06)" }}>
              <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{
                background:"transparent", border:"1px solid rgba(232,224,208,0.1)",
                color:"rgba(232,224,208,0.4)", padding:"6px 12px",
                fontSize:"0.4rem", letterSpacing:"0.2em", fontFamily:"'Montserrat',sans-serif",
                cursor:"pointer", outline:"none",
              }}>
                <option value="default" style={{background:"#0E0D0B"}}>Saralash</option>
                <option value="price-asc" style={{background:"#0E0D0B"}}>Arzon →</option>
                <option value="price-desc" style={{background:"#0E0D0B"}}>Qimmat →</option>
                <option value="new" style={{background:"#0E0D0B"}}>Yangilar</option>
              </select>
            </div>
          )}
        </div>
      </div>

      {/* ══ BRANCH HERO BANNER ══ */}
      <div style={{
        maxWidth:"1400px", margin:"0 auto",
        padding: isMob ? "20px 16px 0" : "28px 48px 0",
        opacity: transitioning ? 0 : 1, transition:"opacity 0.3s",
      }}>
        <div style={{ position:"relative", overflow:"hidden", height: isMob ? "130px" : "190px", marginBottom: isMob ? "20px" : "28px" }}>
          <img src={branch.img} alt={branch.city} style={{ width:"100%", height:"100%", objectFit:"cover", filter:"brightness(0.28) saturate(0.4)", display:"block" }}/>
          <div style={{
            position:"absolute", inset:0,
            background:"linear-gradient(90deg, rgba(14,13,11,0.96) 0%, rgba(14,13,11,0.4) 55%, rgba(14,13,11,0.1) 100%)",
            display:"flex", alignItems:"center", padding: isMob ? "0 20px" : "0 40px",
            justifyContent:"space-between",
          }}>
            <div>
              <span style={{ fontSize:"0.36rem", letterSpacing:"0.5em", textTransform:"uppercase", color:"rgba(232,224,208,0.28)", display:"block", marginBottom:"6px" }}>
                Filial Kollekciyasi
              </span>
              <div style={{ fontFamily:"'EB Garamond',serif", fontSize: isMob ? "1.9rem" : "2.8rem", color:"#E8E0D0", lineHeight:1, fontWeight:400 }}>
                {branch.city}
              </div>
              <div style={{ fontSize:"0.46rem", color:"rgba(232,224,208,0.38)", letterSpacing:"0.06em", marginTop:"5px" }}>
                {allProducts.length} ta mahsulot
              </div>
            </div>
            {/* today hours on banner */}
            {!isMob && todaySched && (
              <div style={{ textAlign:"right", paddingRight:"8px" }}>
                <div style={{ display:"flex", alignItems:"center", gap:"8px", justifyContent:"flex-end", marginBottom:"6px" }}>
                  <Icon3D type="clock" size={22}/>
                  <span style={{ fontSize:"0.38rem", letterSpacing:"0.32em", textTransform:"uppercase", color:"rgba(232,224,208,0.35)" }}>Bugun</span>
                </div>
                <div style={{ fontFamily:"'EB Garamond',serif", fontSize:"1.6rem", color:"#E8E0D0", lineHeight:1 }}>
                  {todaySched.open} – {todaySched.close}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ══ PRODUCT GRID ══ */}
      <div style={{
        maxWidth:"1400px", margin:"0 auto",
        padding: isMob ? "0 16px 64px" : "0 48px 96px",
        opacity: transitioning ? 0 : 1, transition:"opacity 0.3s",
      }}>
        {shown.length === 0 ? (
          <div style={{ textAlign:"center", padding:"80px 0", color:"rgba(232,224,208,0.3)" }}>
            <div style={{ fontFamily:"'EB Garamond',serif", fontSize:"2rem", marginBottom:"12px" }}>Mahsulot topilmadi</div>
            <p style={{ fontSize:"0.52rem", letterSpacing:"0.08em" }}>Boshqa kategoriya tanlang</p>
          </div>
        ) : (
          <>
            <div style={{ display:"grid", gridTemplateColumns:`repeat(${cols}, 1fr)`, gap: isMob ? "8px" : "12px" }}>
              {shown.map((p, i) => (
                <div key={p.id} style={{ animation:`fadeUp 0.4s ease ${(i % cols) * 0.06}s both` }}>
                  <ProductCard p={p} isMob={isMob}/>
                </div>
              ))}
            </div>
            <div style={{ marginTop:"48px", textAlign:"center" }}>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:"16px", marginBottom:"20px" }}>
                <div style={{ flex:1, maxWidth:"200px", height:"1px", background:"rgba(232,224,208,0.07)" }}/>
                <span style={{ fontSize:"0.42rem", letterSpacing:"0.32em", textTransform:"uppercase", color:"rgba(232,224,208,0.22)" }}>
                  {shown.length} / {filtered.length}
                </span>
                <div style={{ flex:1, maxWidth:"200px", height:"1px", background:"rgba(232,224,208,0.07)" }}/>
              </div>
              <div style={{ width:"240px", height:"1px", background:"rgba(232,224,208,0.08)", margin:"0 auto 24px", position:"relative" }}>
                <div style={{ position:"absolute", top:0, left:0, height:"100%", background:"rgba(232,224,208,0.45)", width:`${(shown.length/filtered.length)*100}%`, transition:"width 0.4s" }}/>
              </div>
              {hasMore && (
                <button onClick={() => setVisibleCount(v => v + 8)} style={{
                  border:"1px solid rgba(232,224,208,0.2)", background:"transparent",
                  color:"rgba(232,224,208,0.6)", padding:"14px 40px",
                  fontSize:"0.44rem", letterSpacing:"0.36em", textTransform:"uppercase",
                  fontFamily:"'Montserrat',sans-serif", cursor:"pointer", transition:"all 0.3s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.background="#E8E0D0"; e.currentTarget.style.color="#0E0D0B"; e.currentTarget.style.borderColor="#E8E0D0"; }}
                  onMouseLeave={e => { e.currentTarget.style.background="transparent"; e.currentTarget.style.color="rgba(232,224,208,0.6)"; e.currentTarget.style.borderColor="rgba(232,224,208,0.2)"; }}
                >
                  Ko'proq Ko'rish →
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

/* ─── MAIN ──────────────────────────────────────────── */
export default function Raffini() {
  const [introGone, setIntroGone] = useState(false);
  const [typStart,  setTypStart]  = useState(false);
  const [activePin, setActivePin] = useState(null);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const [scrolled,  setScrolled]  = useState(false);
  const w = useWindowWidth();
  const isMob  = w <= 640;
  const isTab  = w <= 960;
  const px     = isMob ? "16px" : isTab ? "22px" : "48px";
  const activeBranch = BRANCHES.find(b=>b.id===activePin);

  useEffect(() => {
    setTimeout(() => setTypStart(true), 400);
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn); return () => window.removeEventListener("scroll", fn);
  }, []);
  const { out, done } = useTyping("RAFFINI", 130, typStart);
  useEffect(() => { if (done) setTimeout(() => setIntroGone(true), 1000); }, [done]);
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const navStyle = {
    position:"fixed", top:0, left:0, right:0, zIndex:500,
    display:"flex", alignItems:"center", justifyContent:"space-between",
    padding:`0 ${px}`, height: isMob ? "58px" : "66px",
    background: scrolled ? "rgba(14,13,11,0.97)" : "transparent",
    borderBottom: `1px solid ${scrolled ? "rgba(232,224,208,0.07)" : "transparent"}`,
    transition:"background 0.5s, border-color 0.5s",
  };

  return (
    <div style={{background:"#0E0D0B",color:"#E8E0D0",minHeight:"100vh",fontFamily:"'Montserrat',sans-serif",overflowX:"hidden"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;1,400;1,500&family=Montserrat:wght@300;400;500;600&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        html{scroll-behavior:smooth}
        body{background:#0E0D0B;overflow-x:hidden}
        ::-webkit-scrollbar{width:2px}
        ::-webkit-scrollbar-thumb{background:#2a2a2a}
        select option{background:#0E0D0B;color:#E8E0D0}

        @keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
        @keyframes lineGrow{from{height:0;opacity:0}to{height:52px;opacity:1}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes mqAnim{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        @keyframes scrollPulse{0%{height:0;opacity:0}60%{height:44px;opacity:1}100%{height:44px;opacity:0}}

        .ri{position:fixed;inset:0;z-index:9999;background:#0E0D0B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;transition:opacity 1.1s,visibility 1.1s}
        .ri.out{opacity:0;visibility:hidden;pointer-events:none}
        .ri-word{font-family:'EB Garamond',serif;font-size:clamp(2.8rem,13vw,10rem);font-weight:400;letter-spacing:0.45em;color:#E8E0D0;line-height:1;text-transform:uppercase}
        .ri-line{width:1px;background:#E8E0D0;animation:lineGrow 0.8s ease 0.2s both}
        .ri-sub{font-size:clamp(0.38rem,1.8vw,0.5rem);letter-spacing:0.5em;text-transform:uppercase;color:rgba(232,224,208,0.3);animation:fadeUp 0.6s ease 0.5s both;text-align:center;padding:0 16px}
        .ri-cur{display:inline-block;width:2px;height:0.82em;background:#E8E0D0;margin-left:3px;vertical-align:middle;animation:blink 0.8s infinite}

        .nav-logo{font-family:'EB Garamond',serif;font-size:clamp(1rem,3.5vw,1.38rem);font-weight:400;letter-spacing:0.4em;color:#E8E0D0;text-decoration:none;text-transform:uppercase;white-space:nowrap}
        .nav-links{display:flex;gap:36px;list-style:none}
        .nav-links a{font-size:0.52rem;letter-spacing:0.2em;text-transform:uppercase;color:rgba(232,224,208,0.46);text-decoration:none;transition:color 0.2s;white-space:nowrap}
        .nav-links a:hover{color:#E8E0D0}
        .nav-tag{font-size:0.44rem;letter-spacing:0.26em;text-transform:uppercase;color:rgba(232,224,208,0.26);white-space:nowrap}
        .burger{display:none;flex-direction:column;gap:5px;cursor:pointer;background:none;border:none;padding:6px;touch-action:manipulation}
        .burger span{display:block;width:22px;height:1px;background:#E8E0D0;transition:all 0.3s ease;transform-origin:center}
        .burger.open span:nth-child(1){transform:translateY(6px) rotate(45deg)}
        .burger.open span:nth-child(2){opacity:0;transform:scaleX(0)}
        .burger.open span:nth-child(3){transform:translateY(-6px) rotate(-45deg)}

        .mob-overlay{position:fixed;inset:0;z-index:490;background:#0E0D0B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;pointer-events:none;opacity:0;transform:translateX(100%);transition:transform 0.42s cubic-bezier(0.77,0,0.18,1),opacity 0.42s ease}
        .mob-overlay.open{pointer-events:all;opacity:1;transform:translateX(0)}
        .mob-overlay a{font-family:'EB Garamond',serif;font-size:clamp(2rem,7vw,3rem);font-weight:400;color:rgba(232,224,208,0.55);text-decoration:none;letter-spacing:0.05em;transition:color 0.2s;-webkit-tap-highlight-color:transparent}
        .mob-overlay a:hover{color:#E8E0D0}
        .mob-sub{font-size:0.46rem;letter-spacing:0.48em;text-transform:uppercase;color:rgba(232,224,208,0.16);margin-top:8px}

        .hero{position:relative;width:100%;height:100svh;min-height:500px;display:flex;align-items:flex-end;overflow:hidden}
        .hero-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(0.44)}
        .hero-vign{position:absolute;inset:0;background:linear-gradient(to bottom,rgba(14,13,11,0.05) 15%,rgba(14,13,11,0.48) 58%,rgba(14,13,11,0.97) 100%)}
        .hero-scroll{position:absolute;bottom:24px;left:50%;transform:translateX(-50%);z-index:2;display:flex;flex-direction:column;align-items:center;gap:7px;animation:fadeIn 1s ease 2.2s both}
        .hero-scroll span{font-size:0.4rem;letter-spacing:0.44em;text-transform:uppercase;color:rgba(232,224,208,0.24)}
        .scroll-ln{width:1px;height:42px;background:rgba(232,224,208,0.2);animation:scrollPulse 2s ease-in-out infinite}

        .btn{display:inline-block;border:1px solid rgba(232,224,208,0.36);padding:12px 28px;font-size:0.5rem;letter-spacing:0.32em;text-transform:uppercase;color:#E8E0D0;background:transparent;cursor:pointer;font-family:'Montserrat',sans-serif;font-weight:400;transition:all 0.3s;-webkit-tap-highlight-color:transparent}
        .btn:hover{background:#E8E0D0;color:#0E0D0B;border-color:#E8E0D0}
        .btn-fill{background:#E8E0D0;color:#0E0D0B;border:1px solid #E8E0D0;padding:12px 28px;font-size:0.5rem;letter-spacing:0.32em;text-transform:uppercase;cursor:pointer;font-family:'Montserrat',sans-serif;font-weight:600;transition:all 0.3s;-webkit-tap-highlight-color:transparent}
        .btn-fill:hover{background:transparent;color:#E8E0D0}

        .stat{text-align:center;transition:background 0.3s}
        .stat:hover{background:rgba(232,224,208,0.02)}
        .stat-n{font-family:'EB Garamond',serif;font-weight:400;color:#E8E0D0;line-height:1;display:block}
        .stat-l{font-size:0.44rem;letter-spacing:0.44em;text-transform:uppercase;color:rgba(232,224,208,0.26);display:block;margin-top:7px}

        .mq{overflow:hidden;padding:16px 0;border-top:1px solid rgba(232,224,208,0.05);border-bottom:1px solid rgba(232,224,208,0.05)}
        .mq-track{display:flex;width:max-content;animation:mqAnim 30s linear infinite}
        .mq-item{display:flex;align-items:center;gap:40px;padding:0 40px;font-size:0.48rem;letter-spacing:0.46em;text-transform:uppercase;color:rgba(232,224,208,0.18);white-space:nowrap}
        .mq-dot{width:3px;height:3px;border-radius:50%;background:rgba(232,224,208,0.14);flex-shrink:0}

        .wcard{background:#0E0D0B;overflow:hidden}
        .wimg{width:100%;aspect-ratio:2/3;object-fit:cover;display:block;filter:grayscale(100%) brightness(0.66);transition:all 0.6s}
        .wcard:hover .wimg{filter:grayscale(0%) brightness(0.82);transform:scale(1.04)}
        .winfo{padding:14px 12px;border-top:1px solid rgba(232,224,208,0.07)}
        .wname{font-family:'EB Garamond',serif;font-size:0.92rem;color:#E8E0D0;display:block;margin-bottom:3px}
        .wrole{font-size:0.44rem;letter-spacing:0.24em;text-transform:uppercase;color:rgba(232,224,208,0.26)}

        .br-item{padding:17px 0;border-bottom:1px solid rgba(232,224,208,0.07);cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:10px;transition:all 0.2s;-webkit-tap-highlight-color:transparent}
        .br-item:first-of-type{border-top:1px solid rgba(232,224,208,0.07)}
        .br-item:hover .br-city,.br-item.act .br-city{color:#E8E0D0}
        .br-num{font-size:0.4rem;letter-spacing:0.28em;color:rgba(232,224,208,0.16);min-width:26px;flex-shrink:0}
        .br-city{font-family:'EB Garamond',serif;font-size:clamp(1rem,3vw,1.24rem);color:rgba(232,224,208,0.5);display:block;transition:color 0.2s;line-height:1;margin-bottom:2px}
        .br-addr{font-size:0.48rem;color:rgba(232,224,208,0.2);letter-spacing:0.04em}
        .br-arr{font-size:0.8rem;color:rgba(232,224,208,0.12);transition:all 0.2s;flex-shrink:0}
        .br-item:hover .br-arr,.br-item.act .br-arr{color:rgba(232,224,208,0.5);transform:translateX(4px)}
        .br-prev{margin-top:20px;animation:fadeUp 0.24s ease}
        .br-prev img{width:100%;height:130px;object-fit:cover;display:block;filter:brightness(0.66)}
        .br-prev-info{padding:10px 0 0}
        .br-prev-name{font-family:'EB Garamond',serif;font-size:0.98rem;color:#E8E0D0;display:block;margin-bottom:2px}
        .br-prev-addr{font-size:0.52rem;color:rgba(232,224,208,0.3);line-height:1.7}

        .gi{position:relative;overflow:hidden;cursor:pointer}
        .gi img{width:100%;height:100%;object-fit:cover;display:block;filter:brightness(0.42) grayscale(8%);transition:all 0.7s}
        .gi:hover img{transform:scale(1.04);filter:brightness(0.56) grayscale(0%)}
        .gi-ov{position:absolute;inset:0;background:linear-gradient(to top,rgba(14,13,11,0.9) 0%,transparent 55%)}
        .gi-info{position:absolute;bottom:0;left:0;right:0}
        .gi-city{font-family:'EB Garamond',serif;color:#E8E0D0;display:block;margin-bottom:3px;line-height:1}
        .gi-addr{font-size:0.5rem;color:rgba(232,224,208,0.4);letter-spacing:0.08em}
        .gi-num{position:absolute;top:14px;right:14px;font-size:0.4rem;letter-spacing:0.26em;color:rgba(232,224,208,0.26)}

        .div-img img{width:100%;height:100%;object-fit:cover;filter:brightness(0.36);display:block}
        .div-txt{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:0 24px}
        .div-q{font-family:'EB Garamond',serif;font-style:italic;font-weight:400;color:#E8E0D0;text-align:center;line-height:1.32}

        .cta-pre{font-size:0.46rem;letter-spacing:0.52em;text-transform:uppercase;color:rgba(232,224,208,0.26);margin-bottom:22px}
        .cta-h2{font-family:'EB Garamond',serif;font-weight:400;color:#E8E0D0;line-height:0.9;margin-bottom:40px}
        .cta-h2 em{font-style:italic}

        .ft-logo{font-family:'EB Garamond',serif;font-size:clamp(1.4rem,4vw,1.85rem);font-weight:400;letter-spacing:0.4em;color:#E8E0D0;display:block;margin-bottom:14px}
        .ft-desc{font-size:0.59rem;color:rgba(232,224,208,0.24);line-height:1.95;letter-spacing:0.04em}
        .ft-soc{display:flex;gap:14px;margin-top:22px;flex-wrap:wrap}
        .ft-soc a{font-size:0.46rem;letter-spacing:0.2em;text-transform:uppercase;color:rgba(232,224,208,0.24);text-decoration:none;transition:color 0.2s}
        .ft-soc a:hover{color:#E8E0D0}
        .ft-col-t{font-size:0.42rem;letter-spacing:0.5em;text-transform:uppercase;color:rgba(232,224,208,0.14);margin-bottom:16px;display:block}
        .ft-links{list-style:none;display:flex;flex-direction:column;gap:10px}
        .ft-links a{font-size:0.62rem;color:rgba(232,224,208,0.28);text-decoration:none;letter-spacing:0.04em;transition:all 0.2s;display:block}
        .ft-links a:hover{color:#E8E0D0;padding-left:4px}
        .ft-big-t{font-family:'EB Garamond',serif;font-weight:400;letter-spacing:0.08em;color:rgba(232,224,208,0.02);line-height:0.85;user-select:none;text-transform:uppercase}
        .ft-copy{font-size:0.48rem;color:rgba(232,224,208,0.12);letter-spacing:0.1em}
        .ft-mid{font-family:'EB Garamond',serif;font-size:0.76rem;color:rgba(232,224,208,0.05);letter-spacing:0.46em;text-transform:uppercase}
        .ft-pol{display:flex;gap:14px}
        .ft-pol a{font-size:0.48rem;color:rgba(232,224,208,0.12);text-decoration:none;transition:color 0.2s}
        .ft-pol a:hover{color:rgba(232,224,208,0.4)}
      `}</style>

      {/* ══ INTRO ══ */}
      <div className={`ri${introGone?" out":""}`}>
        <div className="ri-word">{out}{!done&&<span className="ri-cur"/>}</div>
        <div className="ri-line"/>
        {typStart&&<div className="ri-sub">Erkaklar Premium Do'koni — Est. 2018</div>}
      </div>

      {/* ══ MOBILE MENU ══ */}
      <div className={`mob-overlay${menuOpen?" open":""}`}>
        {NAV_LINKS.map(([h,l])=>(
          <a key={h} href={h} onClick={()=>setMenuOpen(false)}>{l}</a>
        ))}
        <span className="mob-sub">Erkaklar Do'koni · O'zbekiston</span>
      </div>

      {/* ══ NAV ══ */}
      <nav style={navStyle}>
        <a href="#hero" className="nav-logo">Raffini</a>
        {!isTab && (
          <ul className="nav-links" style={{position:"absolute",left:"50%",transform:"translateX(-50%)"}}>
            {NAV_LINKS.map(([h,l])=><li key={h}><a href={h}>{l}</a></li>)}
          </ul>
        )}
        <div style={{display:"flex",alignItems:"center",gap:"16px"}}>
          {!isTab && <span className="nav-tag">Erkaklar Do'koni</span>}
          {isTab && (
            <button className={`burger${menuOpen?" open":""}`} onClick={()=>setMenuOpen(m=>!m)} aria-label="Menu" style={{display:"flex"}}>
              <span/><span/><span/>
            </button>
          )}
        </div>
      </nav>

      {/* ══ HERO ══ */}
      <section id="hero" style={{position:"relative",width:"100%",height:"100svh",minHeight:"500px",display:"flex",alignItems:"flex-end",overflow:"hidden"}}>
        <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1800&q=90" alt="hero" className="hero-bg"/>
        <div className="hero-vign"/>
        <div style={{position:"relative",zIndex:2,width:"100%",padding:`0 ${px} ${isMob?"48px":"68px"}`,display:"flex",alignItems:"flex-end",justifyContent:"space-between",gap:"20px",animation:"fadeUp 1s ease 1.3s both"}}>
          <div>
            <div style={{fontSize:"0.46rem",letterSpacing:"0.46em",textTransform:"uppercase",color:"rgba(232,224,208,0.38)",marginBottom:"14px"}}>
              Premium Erkaklar Kiyimi — O'zbekiston
            </div>
            <h1 style={{fontFamily:"'EB Garamond',serif",fontSize:`clamp(${isMob?"2.4rem":"3rem"},9vw,8.5rem)`,fontWeight:400,lineHeight:0.88,color:"#E8E0D0"}}>
              Sifatli<br/><em>Erkak</em><br/>Uslubi
            </h1>
          </div>
          {!isTab && (
            <div style={{flexShrink:0,textAlign:"right",paddingBottom:"4px",maxWidth:"265px"}}>
              <p style={{fontSize:"0.62rem",lineHeight:2,color:"rgba(232,224,208,0.44)",marginBottom:"22px",letterSpacing:"0.04em"}}>
                O'zbekiston bo'ylab 5 ta filialda premium erkaklar kiyimi.
              </p>
              <button className="btn" onClick={()=>document.getElementById("products")?.scrollIntoView({behavior:"smooth"})}>
                Kollekciyani Ko'rish
              </button>
            </div>
          )}
        </div>
        <div className="hero-scroll"><span>Skrolling</span><div className="scroll-ln"/></div>
      </section>

      {/* ══ STATS ══ */}
      <div style={{display:"grid",gridTemplateColumns:`repeat(${isMob?"2":"4"},1fr)`,borderTop:"1px solid rgba(232,224,208,0.07)"}}>
        {[{n:5,s:"",l:"Filial"},{n:2400,s:"+",l:"Mijozlar"},{n:120,s:"+",l:"Mahsulot"},{n:6,s:"",l:"Yil Tajriba"}].map(({n,s,l},i)=>(
          <div key={l} className="stat" style={{padding:`${isMob?"28px":"46px"} 12px`,borderRight:(isMob?i%2!==1:i!==3)?"1px solid rgba(232,224,208,0.07)":"none",borderTop:(isMob&&i>=2)?"1px solid rgba(232,224,208,0.07)":"none"}}>
            <span className="stat-n" style={{fontSize:isMob?"2.6rem":"3.4rem"}}><N n={n} s={s}/></span>
            <span className="stat-l">{l}</span>
          </div>
        ))}
      </div>

      {/* ══ MARQUEE ══ */}
      <div className="mq">
        <div className="mq-track">
          {[...Array(2)].flatMap((_,i)=>
            ["Raffini","Premium Kiyim","Erkaklar Uslubi","Toshkent","Samarqand","Buxoro","Namangan","Andijon","Did va Sifat"].map((word,j)=>(
              <span className="mq-item" key={`${i}-${j}`}>{word}<span className="mq-dot"/></span>
            ))
          )}
        </div>
      </div>

      {/* ══ PRODUCTS — FULL SECTION ══ */}
      <ProductsSection isMob={isMob} isTab={isTab} />

      {/* ══ DIVIDER ══ */}
      <div className="div-img" style={{width:"100%",height:isMob?"44vh":"62vh",minHeight:"200px",position:"relative",overflow:"hidden"}}>
        <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1800&q=90" alt="quote"/>
        <div className="div-txt">
          <div className="div-q" style={{fontSize:`clamp(1.3rem,${isMob?"5":"4"}vw,4rem)`,maxWidth:"820px"}}>
            "Kiyim — bu odamning ikkinchi siymosi."
          </div>
        </div>
      </div>

      {/* ══ WORKERS ══ */}
      <section id="workers" style={{padding:`${isMob?"64px":"112px"} ${px} 0`}}>
        <div style={{maxWidth:"1360px",margin:"0 auto"}}>
          <span style={{fontSize:"0.44rem",letterSpacing:"0.5em",textTransform:"uppercase",color:"rgba(232,224,208,0.18)",display:"block",marginBottom:"20px"}}>— Jamoamiz</span>
          <h2 style={{fontFamily:"'EB Garamond',serif",fontSize:"clamp(2.2rem,5vw,5rem)",fontWeight:400,color:"#E8E0D0",lineHeight:0.92,marginBottom:isMob?"36px":"64px"}}>Bizning<br/><em>Ishchilarimiz</em></h2>
        </div>
        <div style={{display:"grid",gridTemplateColumns:`repeat(${isMob?"2":isTab?"3":"6"},1fr)`,gap:"1px",background:"rgba(232,224,208,0.06)"}}>
          {WORKERS.map(w=>(
            <div key={w.name} className="wcard">
              <img src={w.img} alt={w.name} className="wimg" loading="lazy"/>
              <div className="winfo"><span className="wname">{w.name}</span><span className="wrole">{w.role}</span></div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ MAP ══ */}
      <section id="location" style={{padding:`${isMob?"64px":"112px"} ${px}`}}>
        <div style={{maxWidth:"1360px",margin:"0 auto"}}>
          <span style={{fontSize:"0.44rem",letterSpacing:"0.5em",textTransform:"uppercase",color:"rgba(232,224,208,0.18)",display:"block",marginBottom:"20px"}}>— O'zbekiston bo'ylab</span>
          <h2 style={{fontFamily:"'EB Garamond',serif",fontSize:"clamp(2.2rem,5vw,5rem)",fontWeight:400,color:"#E8E0D0",lineHeight:0.92,marginBottom:isMob?"36px":"64px"}}>Filiallar<br/><em>Joylashuvi</em></h2>
        </div>
        <div style={{display:"grid",gridTemplateColumns:isTab?"1fr":"1.4fr 1fr",gap:"2px",background:"rgba(232,224,208,0.06)"}}>
          <div style={{background:"#0E0D0B",overflow:"hidden",minHeight:isMob?"300px":"400px",height:isTab?"360px":"auto"}}>
            <LeafletMap activeId={activePin} onSelect={setActivePin}/>
          </div>
          <div style={{background:"#0E0D0B",padding:isMob?"20px 16px":"36px 32px",display:"flex",flexDirection:"column"}}>
            <span style={{fontSize:"0.42rem",letterSpacing:"0.48em",textTransform:"uppercase",color:"rgba(232,224,208,0.15)",marginBottom:"28px",display:"block"}}>
              — Filiallar Ro'yxati
            </span>
            <div>
              {BRANCHES.map((b,i)=>(
                <div key={b.id} className={`br-item${activePin===b.id?" act":""}`} onClick={()=>setActivePin(activePin===b.id?null:b.id)}>
                  <span className="br-num">0{i+1}</span>
                  <div style={{flex:1}}>
                    <span className="br-city">{b.city}</span>
                    <span className="br-addr">{b.addr}</span>
                  </div>
                  <span className="br-arr">→</span>
                </div>
              ))}
            </div>
            {activeBranch&&(
              <div className="br-prev">
                <img src={activeBranch.img} alt={activeBranch.city}/>
                <div style={{padding:"10px 0 0"}}>
                  <span className="br-prev-name">{activeBranch.name}</span>
                  <span style={{fontSize:"0.52rem",color:"rgba(232,224,208,0.3)",lineHeight:1.7,display:"block"}}>
                    {activeBranch.addr}<br/>{activeBranch.phone}
                  </span>
                  <div style={{marginTop:"8px"}}>
                    <span style={{fontSize:"0.44rem",letterSpacing:"0.22em",textTransform:"uppercase",color:"rgba(232,224,208,0.2)"}}>
                      {(() => {
                        const wh = WORKING_HOURS[activeBranch.id];
                        const jsDay = new Date().getDay();
                        const todayI = jsDay === 0 ? 6 : jsDay - 1;
                        const s = wh.schedule[todayI];
                        return s ? `Bugun: ${s.open} – ${s.close}` : "Bugun yopiq";
                      })()}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ══ GALLERY ══ */}
      <section id="branches" style={{paddingBottom:0}}>
        <div style={{padding:`${isMob?"64px":"96px"} ${px} ${isMob?"36px":"44px"}`}}>
          <span style={{fontSize:"0.44rem",letterSpacing:"0.5em",textTransform:"uppercase",color:"rgba(232,224,208,0.18)",display:"block",marginBottom:"20px"}}>— Do'konlarimiz</span>
          <h2 style={{fontFamily:"'EB Garamond',serif",fontSize:"clamp(2.2rem,5vw,5rem)",fontWeight:400,color:"#E8E0D0",lineHeight:0.92}}>Filiallar<br/><em>Galereyasi</em></h2>
        </div>
        {isMob ? (
          <div style={{display:"flex",flexDirection:"column",gap:"2px"}}>
            {BRANCHES.map((b,i)=>(
              <div key={b.id} className="gi" style={{height:"220px"}}>
                <img src={b.img} alt={b.city} loading="lazy"/>
                <div className="gi-ov"/>
                <span className="gi-num">0{i+1}</span>
                <div className="gi-info" style={{padding:"20px 18px"}}>
                  <span className="gi-city" style={{fontSize:"1.6rem"}}>{b.city}</span>
                  <span className="gi-addr">{b.addr}</span>
                </div>
              </div>
            ))}
          </div>
        ) : isTab ? (
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"2px"}}>
            {BRANCHES.map((b,i)=>(
              <div key={b.id} className="gi" style={{height:i===0?"320px":"220px",gridColumn:i===0?"1/3":"auto"}}>
                <img src={b.img} alt={b.city} loading="lazy"/>
                <div className="gi-ov"/>
                <span className="gi-num">0{i+1}</span>
                <div className="gi-info" style={{padding:"22px 20px"}}>
                  <span className="gi-city" style={{fontSize:"1.75rem"}}>{b.city}</span>
                  <span className="gi-addr">{b.addr}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gridTemplateRows:"520px 340px",gap:"2px"}}>
            {BRANCHES.map((b,i)=>(
              <div key={b.id} className="gi" style={{gridRow:i===0?"1/3":"auto"}}>
                <img src={b.img} alt={b.city} loading="lazy"/>
                <div className="gi-ov"/>
                <span className="gi-num">0{i+1}</span>
                <div className="gi-info" style={{padding:"26px 22px"}}>
                  <span className="gi-city" style={{fontSize:"1.8rem"}}>{b.city}</span>
                  <span className="gi-addr">{b.addr}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ══ CTA ══ */}
      <div style={{padding:`${isMob?"76px":"130px"} ${px}`,borderTop:"1px solid rgba(232,224,208,0.07)",textAlign:"center"}}>
        <div className="cta-pre">— Raffini · Est. 2018</div>
        <h2 className="cta-h2" style={{fontSize:`clamp(2.4rem,${isMob?"9":"8"}vw,6.5rem)`}}>
          Eng Yaxshi<br/><em>Kiyimni</em><br/>Tanlang
        </h2>
        <div style={{display:"flex",gap:"10px",alignItems:"center",justifyContent:"center",flexWrap:"wrap",flexDirection:isMob?"column":"row"}}>
          <button className="btn-fill" style={isMob?{width:"100%",maxWidth:"260px"}:{}} onClick={()=>document.getElementById("products")?.scrollIntoView({behavior:"smooth"})}>
            Kollekciya
          </button>
          <button className="btn" style={isMob?{width:"100%",maxWidth:"260px"}:{}} onClick={()=>document.getElementById("location")?.scrollIntoView({behavior:"smooth"})}>
            Filial Topish
          </button>
        </div>
      </div>

      {/* ══ FOOTER ══ */}
      <footer style={{borderTop:"1px solid rgba(232,224,208,0.07)",padding:`${isMob?"44px":"68px"} ${px} ${isMob?"28px":"36px"}`}}>
        <div style={{display:"grid",gridTemplateColumns:isMob?"1fr":isTab?"1fr 1fr":`2fr 1fr 1fr 1fr 1fr`,gap:isMob?"24px":isTab?"28px":"38px",maxWidth:"1360px",margin:"0 auto",paddingBottom:isMob?"32px":"58px",borderBottom:"1px solid rgba(232,224,208,0.07)"}}>
          <div>
            <span className="ft-logo">Raffini</span>
            <p className="ft-desc" style={{maxWidth:isMob?"100%":"248px"}}>
              Erkaklar uchun premium kiyim markasi. O'zbekistonda 2018-yildan beri. Sifat, did va zamonaviylik.
            </p>
            <div className="ft-soc">{["Instagram","Telegram","YouTube","TikTok"].map(s=><a href="#" key={s}>{s}</a>)}</div>
          </div>
          <div>
            <span className="ft-col-t">Navigaciya</span>
            <ul className="ft-links">
              {[["#hero","Bosh Sahifa"],["#products","Mahsulotlar"],["#workers","Ishchilar"],["#location","Joylashuv"],["#branches","Filiallar"]].map(([h,l])=>(
                <li key={h}><a href={h}>{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <span className="ft-col-t">Filiallar</span>
            <ul className="ft-links">{BRANCHES.map(b=><li key={b.id}><a href="#location">{b.city}</a></li>)}</ul>
          </div>
          <div>
            <span className="ft-col-t">Aloqa</span>
            <ul className="ft-links">
              <li><a href="tel:+998901234567">+998 90 123 45 67</a></li>
              <li><a href="mailto:info@raffini.uz">info@raffini.uz</a></li>
              <li><a href="#">Du–Shan: 09:00–21:00</a></li>
            </ul>
          </div>
          <div>
            <span className="ft-col-t">Huquqiy</span>
            <ul className="ft-links">
              <li><a href="#">Maxfiylik</a></li>
              <li><a href="#">Shartlar</a></li>
              <li><a href="#">Cookies</a></li>
            </ul>
          </div>
        </div>
        <div style={{textAlign:"center",overflow:"hidden",padding:"36px 0 0",maxWidth:"1360px",margin:"0 auto"}}>
          <div className="ft-big-t" style={{fontSize:`clamp(3rem,${isMob?"14":"16"}vw,15rem)`}}>RAFFINI</div>
        </div>
        <div style={{maxWidth:"1360px",margin:"0 auto",paddingTop:"22px",display:"flex",alignItems:isMob?"flex-start":"center",justifyContent:"space-between",flexWrap:"wrap",flexDirection:isMob?"column":"row",gap:"8px"}}>
          <span className="ft-copy">© 2024 Raffini. Barcha huquqlar himoyalangan.</span>
          {!isMob && <span className="ft-mid">RAFFINI · UZ</span>}
          <div className="ft-pol"><a href="#">Maxfiylik</a><a href="#">Shartlar</a></div>
        </div>
      </footer>
    </div>
  );
}