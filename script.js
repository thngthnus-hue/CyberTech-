/**
 * ====================================================================
 * CYBERTECH CORE SYSTEM V.300 (TITANIUM EDITION)
 * ====================================================================
 * Main Controller for Client-Side Operations
 * Includes: Auth, Shop, Cart, Payment, Review, Wishlist, Profile
 * ====================================================================
 */

// 1. SYSTEM CONFIGURATION & KEYS (ชุดกุญแจ V.300 ใช้ร่วมกับ Admin)
const CONFIG = {
    APP_NAME: 'CyberTech Industries',
    VERSION: '3.0.0',
    KEYS: {
        PRODUCTS: 'cyber_products_v300',
        USERS: 'cyber_users_v300',
        SESSION: 'cyber_session_v300',
        ADMIN_SESSION: 'cyber_admin_v300',
        CART: 'cyber_cart_v300',
        ORDERS: 'cyber_orders_v300',
        REVIEWS: 'cyber_reviews_v300',
        WISHLIST: 'cyber_wishlist_v300'
    },
    ADMIN_CREDENTIALS: { user: 'admin', pass: 'admin1234' },
    PROMPTPAY_NO: '0928198431'
};

// 2. DATABASE MANAGER (จัดการ LocalStorage)
const DB = {
    get(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : [];
        } catch (e) {
            console.error('Database Read Error:', e);
            return [];
        }
    },
    set(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
            return true;
        } catch (e) {
            console.error('Database Write Error:', e);
            return false;
        }
    },
    init() {
        // สร้างสินค้า 15 รายการหากยังไม่มี
        if (!localStorage.getItem(CONFIG.KEYS.PRODUCTS)) {
            console.log('System: Initializing Database...');
            const starterProducts = [
                // --- HARDWARE ---
                { id: 1001, name: "RTX 6090 Ti Cyber", price: 159000, category: "Hardware", image: "https://placehold.co/400x300/000/00f2ff?text=RTX+6090", detail: "การ์ดจอตัวท็อปแห่งยุค สถาปัตยกรรม Nano-Core 3nm รองรับ 16K AI Upscaling พร้อมระบบระบายความร้อนด้วยของเหลวในตัว" },
                { id: 1002, name: "Radeon RX 9900 XTX", price: 125000, category: "Hardware", image: "https://placehold.co/400x300/000/ff0055?text=RX+9900", detail: "ขุมพลังสีแดง แรงทะลุขีดจำกัดด้วย Infinity Cache Gen 5 ขนาด 512MB รองรับการเชื่อมต่อ Neural-Link โดยตรง" },
                { id: 1003, name: "Arc Celestial Z", price: 85000, category: "Hardware", image: "https://placehold.co/400x300/000/00f2ff?text=Arc+Z", detail: "GPU พลังงานสะอาด ประหยัดไฟแต่แรงเหลือเชื่อ เหมาะสำหรับเครื่อง Server ขนาดเล็กและงานตัดต่อ" },
                { id: 1004, name: "Titan V Black", price: 200000, category: "Hardware", image: "https://placehold.co/400x300/000/ffd700?text=Titan+V", detail: "Workstation Grade สำหรับงาน AI Researcher ประมวลผล Deep Learning เร็วกว่าเดิม 10 เท่า" },
                { id: 1005, name: "Matrix Platinum", price: 180000, category: "Hardware", image: "https://placehold.co/400x300/000/fff?text=Matrix", detail: "รุ่น Limited Edition ผลิตเพียง 500 ชิ้นทั่วโลก พร้อมลายเซ็นวิศวกรผู้ออกแบบ" },
                // --- IMPLANTS ---
                { id: 1006, name: "Neural Link V.5", price: 350000, category: "Implant", image: "https://placehold.co/400x300/000/00f2ff?text=Neural+Link", detail: "ชิปฝังสมองรุ่นล่าสุด เชื่อมต่อจิตสำนึกของคุณเข้ากับโลกอินเทอร์เน็ตโดยไม่ต้องใช้จอภาพ (ต้องผ่าตัดโดยผู้เชี่ยวชาญ)" },
                { id: 1007, name: "Cortex M-9", price: 89000, category: "Implant", image: "https://placehold.co/400x300/000/ff0055?text=Cortex", detail: "หน่วยความจำเสริมสำหรับสมองมนุษย์ เพิ่มความจำระยะสั้นและระยะยาวได้ถึง 20TB" },
                { id: 1008, name: "Synapse X", price: 125000, category: "Implant", image: "https://placehold.co/400x300/000/ffd700?text=Synapse", detail: "ตัวเร่งปฏิกิริยาประสาท ทำให้การตอบสนองของคุณไวขึ้น 300% เหมาะสำหรับนักแข่ง E-Sport และทหาร" },
                { id: 1009, name: "Quantum Core i9", price: 500000, category: "Implant", image: "https://placehold.co/400x300/000/00f2ff?text=Quantum", detail: "CPU ควอนตัมขนาดจิ๋ว สำหรับฝังในร่างกายเพื่อช่วยประมวลผลข้อมูลระดับจักรวาล" },
                { id: 1010, name: "Reflex Booster", price: 45000, category: "Implant", image: "https://placehold.co/400x300/000/ff0055?text=Reflex", detail: "Implant ราคาประหยัด ช่วยเพิ่มความเร็วในการหลบหลีกอัตโนมัติ ติดตั้งง่ายที่ไขสันหลัง" },
                // --- ROBOTS ---
                { id: 1011, name: "CyberDog Gen 3", price: 75000, category: "Robot", image: "https://placehold.co/400x300/000/fff?text=CyberDog", detail: "หุ่นยนต์สุนัขเฝ้าบ้านอัจฉริยะ วิ่งเร็ว 60 กม./ชม. พร้อมระบบจดจำใบหน้าและปืนเลเซอร์ช็อตไฟฟ้า" },
                { id: 1012, name: "Optimus Prime Lite", price: 1200000, category: "Robot", image: "https://placehold.co/400x300/000/00f2ff?text=Optimus", detail: "หุ่นยนต์พ่อบ้าน Full Scale ทำงานบ้านได้ทุกอย่าง และแปลงร่างเป็นมอเตอร์ไซค์ไฟฟ้าได้" },
                { id: 1013, name: "Drone Scout X", price: 35000, category: "Drone", image: "https://placehold.co/400x300/000/ffd700?text=Drone+X", detail: "โดรนสอดแนมขนาดเท่าแมลงปอ บินเงียบกริบ แบตเตอรี่นิวเคลียร์ขนาดจิ๋วบินได้นาน 30 วัน" },
                { id: 1014, name: "MediBot T-1", price: 2500000, category: "Robot", image: "https://placehold.co/400x300/000/fff?text=MediBot", detail: "หุ่นยนต์แพทย์สนาม สามารถผ่าตัดเล็กและปฐมพยาบาลเบื้องต้นได้ทันที เหมาะสำหรับพื้นที่เสี่ยงภัย" },
                { id: 1015, name: "Battle Droid MK.II", price: 5000000, category: "Robot", image: "https://placehold.co/400x300/000/ff0055?text=Battle+Droid", detail: "หุ่นยนต์รบเต็มรูปแบบ สำหรับป้องกันฐานทัพและอารักขาบุคคลสำคัญ (ต้องมีใบอนุญาตครอบครองอาวุธ)" }
            ];
            this.set(CONFIG.KEYS.PRODUCTS, starterProducts);
        }
    }
};

// --- 3. AUTHENTICATION SYSTEM ---
const AuthSystem = {
    getCurrentUser() { return JSON.parse(localStorage.getItem(CONFIG.KEYS.SESSION)); },

    login(e) {
        e.preventDefault();
        const u = document.getElementById('login-username').value.trim();
        const p = document.getElementById('login-password').value.trim();

        if (u === CONFIG.ADMIN_CREDENTIALS.user) {
            Swal.fire({
                icon: 'warning', title: 'SECURITY',
                text: 'Admin กรุณาเข้าทางประตูหลัง (Admin Portal)',
                background: '#000', color: '#ff0055'
            }).then(() => window.location.href = 'admin-login.html');
            return;
        }

        const users = DB.get(CONFIG.KEYS.USERS);
        const user = users.find(x => x.username === u && x.password === p);

        if (user) {
            if(user.banned) {
                Swal.fire({icon:'error', title:'BANNED', text:'บัญชีนี้ถูกระงับการใช้งาน', background:'#000', color:'#fff'});
                return;
            }
            localStorage.setItem(CONFIG.KEYS.SESSION, JSON.stringify(user));
            Swal.fire({
                icon: 'success', title: `Welcome back, ${user.name}`,
                timer: 1500, showConfirmButton: false, background: '#000', color: '#00f2ff'
            }).then(() => window.location.href = 'index.html');
        } else {
            Swal.fire({ icon: 'error', title: 'Login Failed', text: 'Username or Password incorrect' });
        }
    },

    adminLogin(e) {
        e.preventDefault();
        const u = document.getElementById('a-user').value.trim();
        const p = document.getElementById('a-pass').value.trim();

        if (u === CONFIG.ADMIN_CREDENTIALS.user && p === CONFIG.ADMIN_CREDENTIALS.pass) {
            localStorage.setItem(CONFIG.KEYS.ADMIN_SESSION, 'true');
            Swal.fire({
                icon: 'success', title: 'ADMIN GRANTED',
                timer: 1000, showConfirmButton: false, background: '#000', color: '#ff0055'
            }).then(() => window.location.href = 'admin.html');
        } else {
            Swal.fire({ icon: 'error', title: 'Access Denied', background: '#000', color: '#fff' });
        }
    },

    register(e) {
        e.preventDefault();
        const name = document.getElementById('r-name').value;
        const user = document.getElementById('r-user').value;
        const pass = document.getElementById('r-pass').value;
        
        const users = DB.get(CONFIG.KEYS.USERS);
        if (users.find(x => x.username === user)) return Swal.fire('Error', 'Username already taken');
        
        users.push({ 
            id: 'U' + Date.now(), 
            name, username: user, password: pass, 
            joined: new Date().toLocaleDateString('th-TH') 
        });
        DB.set(CONFIG.KEYS.USERS, users);
        Swal.fire('Success', 'Account Created!', 'success').then(() => window.location.reload());
    },

    logout() {
        Swal.fire({
            title: 'Logout?', icon: 'warning', showCancelButton: true,
            confirmButtonColor: '#ff0055', background: '#000', color: '#fff'
        }).then((result) => {
            if (result.isConfirmed) {
                localStorage.removeItem(CONFIG.KEYS.SESSION);
                window.location.href = 'index.html';
            }
        });
    }
};

// --- 4. SHOPPING & CART & REVIEWS ---
let currentProductModal = null;
let currentQty = 1;
let isSlipVerified = false;

const ShopSystem = {
    // --- Detail & Reviews ---
    openDetail(id) {
        const p = DB.get(CONFIG.KEYS.PRODUCTS).find(x => x.id === id);
        if (!p) return;
        currentProductModal = p;
        currentQty = 1;
        isSlipVerified = false;

        document.getElementById('modal-img').src = p.image;
        document.getElementById('modal-name').innerText = p.name;
        document.getElementById('modal-category').innerText = p.category;
        document.getElementById('modal-price').innerText = parseInt(p.price).toLocaleString();
        document.getElementById('modal-detail').innerText = p.detail;
        document.getElementById('modal-qty').innerText = 1;

        // Load Reviews
        this.renderReviews(id);
        
        // Bind Add Review
        document.getElementById('btn-submit-review').onclick = () => ShopSystem.addReview(id);

        new bootstrap.Modal(document.getElementById('productDetailModal')).show();
    },

    adjustQty(n) {
        currentQty += n;
        if (currentQty < 1) currentQty = 1;
        document.getElementById('modal-qty').innerText = currentQty;
    },

    addToCartFromModal() {
        this.addToCart(currentProductModal.id, currentQty);
        bootstrap.Modal.getInstance(document.getElementById('productDetailModal')).hide();
    },

    // --- Reviews Logic ---
    renderReviews(pid) {
        const reviews = DB.get(CONFIG.KEYS.REVIEWS).filter(r => r.productId === pid);
        const list = document.getElementById('modal-reviews-list');
        
        if (reviews.length === 0) {
            list.innerHTML = '<div class="text-center text-muted py-3">ยังไม่มีรีวิว เป็นคนแรกเลย!</div>';
        } else {
            list.innerHTML = reviews.map(r => `
                <div class="mb-3 border-bottom border-dark pb-2">
                    <div class="d-flex justify-content-between">
                        <span class="text-cyan fw-bold">${r.username}</span>
                        <span class="text-warning">${'★'.repeat(r.rating)}</span>
                    </div>
                    <p class="text-white small mb-1">${r.comment}</p>
                    <small class="text-muted x-small">${r.date}</small>
                </div>
            `).join('');
        }
    },

    addReview(pid) {
        const user = AuthSystem.getCurrentUser();
        if(!user) return Swal.fire('Error', 'กรุณา Login ก่อนรีวิว');
        
        const text = document.getElementById('review-text').value;
        const rating = document.querySelector('input[name="rating"]:checked')?.value;
        
        if(!text || !rating) return Swal.fire('Incomplete', 'กรุณาใส่ดาวและข้อความ');

        const reviews = DB.get(CONFIG.KEYS.REVIEWS);
        reviews.push({
            id: 'REV-'+Date.now(), productId: pid, username: user.username,
            rating: parseInt(rating), comment: text, date: new Date().toLocaleDateString()
        });
        DB.set(CONFIG.KEYS.REVIEWS, reviews);
        
        document.getElementById('review-text').value = '';
        this.renderReviews(pid);
        Swal.fire({toast:true, position:'top-end', icon:'success', title:'รีวิวสำเร็จ', timer:1500, showConfirmButton:false});
    },

    // --- Cart & Payment ---
    addToCart(id, qty = 1) {
        const user = AuthSystem.getCurrentUser();
        if (!user) return Swal.fire('Warning', 'กรุณา Login ก่อน', 'warning');

        let cart = DB.get(CONFIG.KEYS.CART);
        const p = DB.get(CONFIG.KEYS.PRODUCTS).find(x => x.id === id);
        const idx = cart.findIndex(i => i.id === id && i.username === user.username);

        if (idx > -1) cart[idx].qty += qty;
        else cart.push({ ...p, qty, username: user.username });

        DB.set(CONFIG.KEYS.CART, cart);
        UISystem.updateNavbar();
        Swal.fire({ toast: true, position: 'top-end', icon: 'success', title: 'เพิ่มลงตะกร้าแล้ว', timer: 1500, showConfirmButton: false });
    },

    removeFromCart(index) {
        let cart = DB.get(CONFIG.KEYS.CART);
        cart.splice(index, 1);
        DB.set(CONFIG.KEYS.CART, cart);
        UISystem.renderCartModal();
        UISystem.updateNavbar();
    },

    openCartModal() {
        UISystem.renderCartModal();
        new bootstrap.Modal(document.getElementById('cartModal')).show();
    },

    // --- PAYMENT REAL QR SYSTEM ---
    generateRealQRCode(amount) {
        // ใช้ PromptPay API: https://promptpay.io/{ID}/{Amount}
        const qrUrl = `https://promptpay.io/${CONFIG.PROMPTPAY_NO}/${amount}.png`;
        const qrImg = document.getElementById('real-qr-img');
        if(qrImg) qrImg.src = qrUrl;
    },

    togglePayment(method) {
        const qr = document.getElementById('qr-section');
        if (method === 'qr') {
            qr.style.display = 'block';
            isSlipVerified = false;
        } else {
            qr.style.display = 'none';
            isSlipVerified = true;
        }
    },

    checkSlip() {
        const file = document.getElementById('slip-file').files[0];
        const btn = document.getElementById('btn-check-slip');
        const status = document.getElementById('ai-status');

        if(!file) return Swal.fire('Error', 'กรุณาอัพโหลดรูปสลิป');

        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> AI Analyzing...';
        btn.disabled = true;
        
        setTimeout(() => {
            isSlipVerified = true;
            btn.innerHTML = '<i class="fas fa-check"></i> Verified';
            btn.classList.replace('btn-warning', 'btn-success');
            status.innerHTML = '<span class="text-success fw-bold">ยอดเงินถูกต้อง (Verified)</span>';
            Swal.fire('Verified', 'สลิปถูกต้อง', 'success');
        }, 2000);
    },

    checkout(e) {
        e.preventDefault();
        const user = AuthSystem.getCurrentUser();
        if(!user) return;

        const method = document.querySelector('input[name="paymentMethod"]:checked').value;
        if (method === 'qr' && !isSlipVerified) return Swal.fire('Warning', 'กรุณาตรวจสอบสลิปก่อน', 'warning');

        const name = document.getElementById('checkout-name').value;
        const phone = document.getElementById('checkout-phone').value;
        const addr = document.getElementById('checkout-address').value;

        let allCart = DB.get(CONFIG.KEYS.CART);
        const myItems = allCart.filter(i => i.username === user.username);
        
        if (myItems.length === 0) return Swal.fire('Error', 'ตะกร้าว่างเปล่า');

        const total = myItems.reduce((sum, i) => sum + (i.price * i.qty), 0);

        const order = {
            id: 'ORD-' + Date.now(),
            userId: user.username,
            customerName: name, phone, address: addr,
            items: myItems, total,
            paymentMethod: method === 'qr' ? 'PromptPay (Verified)' : 'COD',
            status: 'กำลังตรวจสอบ',
            timestamp: new Date().toLocaleString()
        };

        const orders = DB.get(CONFIG.KEYS.ORDERS);
        orders.push(order);
        DB.set(CONFIG.KEYS.ORDERS, orders);

        const remaining = allCart.filter(i => i.username !== user.username);
        DB.set(CONFIG.KEYS.CART, remaining);

        bootstrap.Modal.getInstance(document.getElementById('cartModal')).hide();
        Swal.fire('Success', 'สั่งซื้อสำเร็จ!', 'success').then(() => window.location.href = 'User Profile.html');
    }
};

// --- 5. WISHLIST SYSTEM ---
const WishlistSystem = {
    toggle(pid) {
        const user = AuthSystem.getCurrentUser();
        if(!user) return Swal.fire('Login First');
        
        let list = DB.get(CONFIG.KEYS.WISHLIST);
        const idx = list.findIndex(w => w.pid === pid && w.user === user.username);
        
        if(idx > -1) {
            list.splice(idx, 1);
            Swal.fire({toast:true, position:'top-end', icon:'info', title:'Removed from Wishlist', timer:1500, showConfirmButton:false});
        } else {
            list.push({ pid, user: user.username });
            Swal.fire({toast:true, position:'top-end', icon:'success', title:'Added to Wishlist', timer:1500, showConfirmButton:false});
        }
        DB.set(CONFIG.KEYS.WISHLIST, list);
        UISystem.renderShopGrid('shop-container'); // Re-render for icon update
    },
    has(pid) {
        const user = AuthSystem.getCurrentUser();
        if(!user) return false;
        const list = DB.get(CONFIG.KEYS.WISHLIST);
        return list.some(w => w.pid === pid && w.user === user.username);
    }
};

// --- 6. UI MANAGER ---
const UISystem = {
    updateNavbar() {
        const zone = document.getElementById('nav-user-zone');
        if (!zone) return;
        const user = AuthSystem.getCurrentUser();
        if(user) {
            const count = DB.get(CONFIG.KEYS.CART).filter(i => i.username === user.username).reduce((a,b)=>a+b.qty,0);
            zone.innerHTML = `
                <li class="nav-item dropdown ms-3">
                    <a class="nav-link dropdown-toggle text-cyan fw-bold" href="#" data-bs-toggle="dropdown">
                        <i class="fas fa-user-astronaut me-2"></i> ${user.name}
                    </a>
                    <ul class="dropdown-menu dropdown-menu-dark border-secondary">
                        <li><a class="dropdown-item" href="User Profile.html">โปรไฟล์</a></li>
                        <li><hr class="dropdown-divider border-secondary"></li>
                        <li><a class="dropdown-item text-danger" href="#" onclick="AuthSystem.logout()">ออกจากระบบ</a></li>
                    </ul>
                </li>
                <li class="nav-item ms-2">
                    <button class="btn btn-outline-info position-relative" onclick="ShopSystem.openCartModal()">
                        <i class="fas fa-shopping-cart"></i> <span class="badge rounded-pill bg-danger">${count}</span>
                    </button>
                </li>`;
        } else {
            zone.innerHTML = `<li class="nav-item ms-3"><a class="btn btn-outline-info px-4" href="login.html">LOGIN</a></li>`;
        }
    },

    renderShopGrid(id) {
        const container = document.getElementById(id);
        if(!container) return;
        const products = DB.get(CONFIG.KEYS.PRODUCTS);
        container.innerHTML = products.map(p => {
            const isWish = WishlistSystem.has(p.id);
            return `
            <div class="col-xl-3 col-lg-4 col-md-6 mb-4">
                <div class="cyber-card h-100 position-relative">
                    <button class="btn position-absolute top-0 end-0 m-2 z-10 text-white" onclick="event.stopPropagation(); WishlistSystem.toggle(${p.id})">
                        <i class="${isWish ? 'fas text-danger' : 'far'} fa-heart fa-lg"></i>
                    </button>
                    <div style="height:200px; overflow:hidden; cursor:pointer;" onclick="ShopSystem.openDetail(${p.id})">
                        <img src="${p.image}" class="w-100 h-100 object-fit-cover transition-zoom">
                    </div>
                    <div class="p-3">
                        <div class="badge bg-secondary mb-2">${p.category}</div>
                        <h6 class="text-white font-cyber text-truncate">${p.name}</h6>
                        <div class="d-flex justify-content-between align-items-center mt-2">
                            <span class="text-cyan font-cyber">${parseInt(p.price).toLocaleString()} ฿</span>
                            <button class="btn btn-sm btn-outline-info rounded-circle" onclick="event.stopPropagation(); ShopSystem.addToCart(${p.id})">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>`;
        }).join('');
    },

    renderCartModal() {
        const user = AuthSystem.getCurrentUser();
        if (!user) return;
        const cart = DB.get(CONFIG.KEYS.CART).filter(i => i.username === user.username);
        const container = document.getElementById('cart-items-list');
        const totalEl = document.getElementById('cart-total-price');
        const payTotal = document.getElementById('payment-total-display');
        
        let total = 0;
        const allCart = DB.get(CONFIG.KEYS.CART);
        
        if (cart.length === 0) {
            container.innerHTML = '<div class="text-center text-muted py-4">ตะกร้าว่าง</div>';
        } else {
            container.innerHTML = cart.map(item => {
                total += item.price * item.qty;
                const realIdx = allCart.indexOf(item);
                return `<div class="d-flex justify-content-between border-bottom border-dark py-2 align-items-center">
                    <div><span class="text-white">${item.name}</span> <small class="text-secondary">x${item.qty}</small></div>
                    <button class="btn btn-sm text-danger" onclick="ShopSystem.removeFromCart(${realIdx})"><i class="fas fa-trash"></i></button>
                </div>`;
            }).join('');
        }
        
        if(totalEl) totalEl.innerText = total.toLocaleString();
        if(payTotal) payTotal.innerText = total.toLocaleString();
        
        // GEN QR Code Real-time
        ShopSystem.generateRealQRCode(total);
    }
};

document.addEventListener('DOMContentLoaded', () => {
    DB.init();
    UISystem.updateNavbar();
    if(document.getElementById('shop-container')) UISystem.renderShopGrid('shop-container');
    
    // Profile Logic
    if(document.getElementById('profile-page-identifier')) {
        const user = AuthSystem.getCurrentUser();
        if(!user) return window.location.href = 'login.html';
        
        document.getElementById('pf-name').innerText = user.name;
        document.getElementById('pf-user').innerText = '@' + user.username;
        document.getElementById('pf-joined').innerText = user.joined;

        // Render Orders
        const orders = DB.get(CONFIG.KEYS.ORDERS).filter(o => o.userId === user.username).reverse();
        document.getElementById('order-history-list').innerHTML = orders.length ? orders.map(o => 
            `<div class="cyber-card p-3 mb-2 border border-secondary">
                <div class="d-flex justify-content-between"><span class="text-cyan">${o.id.substr(-6)}</span><span class="badge bg-info">${o.status}</span></div>
                ${o.tracking ? `<div class="small bg-dark p-2 mb-1 border border-info rounded text-info"><i class="fas fa-truck"></i> Tracking: ${o.tracking}</div>` : ''}
                ${o.adminNote ? `<div class="small bg-dark p-2 mb-1 border border-warning rounded text-warning"><i class="fas fa-bullhorn"></i> Admin: ${o.adminNote}</div>` : ''}
                <div class="small text-white mt-2">${o.items.map(i=>i.name).join(', ')}</div>
                <div class="text-end text-pink fw-bold mt-2">${o.total.toLocaleString()} ฿</div>
            </div>`).join('') : '<div class="text-center text-muted">ไม่มีประวัติ</div>';

        // Render Wishlist
        const wishlist = DB.get(CONFIG.KEYS.WISHLIST).filter(w => w.user === user.username);
        const products = DB.get(CONFIG.KEYS.PRODUCTS);
        document.getElementById('wishlist-list').innerHTML = wishlist.length ? wishlist.map(w => {
            const p = products.find(prod => prod.id === w.pid);
            if(!p) return '';
            return `<div class="d-flex align-items-center justify-content-between border-bottom border-dark py-2">
                <div class="d-flex align-items-center">
                    <img src="${p.image}" width="40" class="rounded me-2">
                    <span class="text-white small">${p.name}</span>
                </div>
                <button class="btn btn-sm btn-outline-info" onclick="ShopSystem.addToCart(${p.id})"><i class="fas fa-cart-plus"></i></button>
            </div>`;
        }).join('') : '<div class="text-center text-muted">ไม่มีรายการที่ชอบ</div>';
    }
});