// Menu Data
    const menuItems = [
      {
        id: 1,
        name: "Margherita Pizza",
        description: "Fresh mozzarella, tomato sauce, and basil on our signature crust",
        price: 800,
        category: "pizza",
        image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=400&h=300&fit=crop",
        time: "25-30",
        rating: 4.8,
        badge: "Popular"
      },
      {
        id: 2,
        name: "Classic Cheeseburger",
        description: "Angus beef patty with cheddar, lettuce, tomato, and special sauce",
        price: 550,
        category: "burger",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
        time: "15-20",
        rating: 4.7
      },
      {
        id: 3,
        name: "Salmon Sushi Roll",
        description: "Fresh Atlantic salmon with avocado and cucumber, 8 pieces",
        price: 1100,
        category: "sushi",
        image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop",
        time: "20-25",
        rating: 4.9,
        badge: "New"
      },
      {
        id: 4,
        name: "Caesar Salad",
        description: "Crisp romaine, parmesan, croutons, and house-made Caesar dressing",
        price: 700,
        category: "salad",
        image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop",
        time: "10-15",
        rating: 4.5
      },
      {
        id: 5,
        name: "Pepperoni Pizza",
        description: "Classic pepperoni with mozzarella and our signature tomato sauce",
        price: 870,
        category: "pizza",
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop",
        time: "25-30",
        rating: 4.8
      },
      {
        id: 6,
        name: "Chocolate Lava Cake",
        description: "Warm chocolate cake with a molten center, served with vanilla ice cream",
        price: 490,
        category: "dessert",
        image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&h=300&fit=crop",
        time: "15-20",
        rating: 4.9,
        badge: "Best Seller"
      },
      {
        id: 7,
        name: "BBQ Bacon Burger",
        description: "Double patty with crispy bacon, BBQ sauce, and onion rings",
        price: 670,
        category: "burger",
        image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=400&h=300&fit=crop",
        time: "15-20",
        rating: 4.6
      },
      {
        id: 8,
        name: "Fresh Lemonade",
        description: "House-made lemonade with fresh mint and a hint of honey",
        price: 290,
        category: "drinks",
        image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&h=300&fit=crop",
        time: "5",
        rating: 4.4
      },
      {
        id: 9,
        name: "Dragon Roll",
        description: "Eel, crab, and cucumber topped with avocado and unagi sauce",
        price: 550,
        category: "sushi",
        image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=400&h=300&fit=crop",
        time: "20-25",
        rating: 4.8
      },
      {
        id: 10,
        name: "Greek Salad",
        description: "Fresh cucumber, tomato, olives, feta cheese with olive oil dressing",
        price: 480,
        category: "salad",
        image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop",
        time: "10-15",
        rating: 4.6
      },
      {
        id: 11,
        name: "Tiramisu",
        description: "Classic Italian dessert with espresso-soaked ladyfingers and mascarpone",
        price: 360,
        category: "dessert",
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop",
        time: "5",
        rating: 4.7
      },
      {
        id: 12,
        name: "Iced Coffee",
        description: "Cold brew coffee served over ice with your choice of milk",
        price: 260,
        category: "drinks",
        image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=400&h=300&fit=crop",
        time: "5",
        rating: 4.5
      }
    ];

    // State
    let cart = [];
    let currentCategory = 'all';

    // DOM Elements
    const menuGrid = document.getElementById('menuGrid');
    const searchBox = document.getElementById("search-box");
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartItems = document.getElementById('cartItems');
    const cartEmpty = document.getElementById('cartEmpty');
    const cartCount = document.getElementById('cartCount');
    const subtotalEl = document.getElementById('subtotal');
    const deliveryFeeEl = document.getElementById('deliveryFee');
    const totalEl = document.getElementById('total');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const toast = document.getElementById('toast');
    const header = document.getElementById('header');

    // Initialize
    document.addEventListener('DOMContentLoaded', () => {
      renderMenu();
      setupEventListeners();
    });

    // Render Menu
    function renderMenu() {
      const filteredItems = currentCategory === 'all' 
        ? menuItems 
        : menuItems.filter(item => item.category === currentCategory);

      menuGrid.innerHTML = filteredItems.map(item => `
        <article class="menu-card">
          <div class="menu-card-image" style="background-image: url('${item.image}')">
            ${item.badge ? `<span class="menu-card-badge">${item.badge}</span>` : ''}
          </div>
          <div class="menu-card-content">
            <div class="menu-card-header">
              <h3>${item.name}</h3>
              <span class="menu-card-price">${item.price.toFixed(2)} ETB</span>
            </div>
            <p class="menu-card-desc">${item.description}</p>
            <div class="menu-card-footer">
              <div class="menu-card-meta">
                <span>⏱️ ${item.time} min</span>
                <span>⭐ ${item.rating}</span>
              </div>
              <button class="add-to-cart" onclick="addToCart(${item.id})">Add</button>
            </div>
          </div>
        </article>
      `).join('');
    }

    // Setup Event Listeners
    function setupEventListeners() {
      // Cart toggle
      document.getElementById('openCart').addEventListener('click', openCart);
      document.getElementById('closeCart').addEventListener('click', closeCart);
      cartOverlay.addEventListener('click', closeCart);

      // Category filter
      document.querySelectorAll('.category-item').forEach(item => {
        item.addEventListener('click', () => {
          document.querySelectorAll('.category-item').forEach(i => i.classList.remove('active'));
          item.classList.add('active');
          currentCategory = item.dataset.category;
          renderMenu();
        });
      });
      document.querySelectorAll('.category-item').forEach(item => {
        document.querySelector("#search-btn").addEventListener('click', () => {
          currentCategory = document.getElementById("search-box").value;
          renderMenu();
        });
      });
      // Header scroll effect
      window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
      });
    }
    
    // Cart Functions
    function openCart() {
      cartSidebar.classList.add('active');
      cartOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeCart() {
      cartSidebar.classList.remove('active');
      cartOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }

    function addToCart(id) {
      const item = menuItems.find(i => i.id === id);
      const existingItem = cart.find(i => i.id === id);

      if (existingItem) {
        existingItem.quantity++;
      } else {
        cart.push({ ...item, quantity: 1 });
      }

      updateCart();
      showToast(`${item.name} added to cart`);
    }

    function removeFromCart(id) {
      cart = cart.filter(item => item.id !== id);
      updateCart();
    }

    function updateQuantity(id, delta) {
      const item = cart.find(i => i.id === id);
      if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
          removeFromCart(id);
        } else {
          updateCart();
        }
      }
    }

    function updateCart() {
      const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
      cartCount.textContent = totalItems;

      if (cart.length === 0) {
        cartEmpty.style.display = 'block';
        cartItems.innerHTML = '';
        cartItems.appendChild(cartEmpty);
        checkoutBtn.disabled = true;
      } else {
        cartEmpty.style.display = 'none';
        cartItems.innerHTML = cart.map(item => `
          <div class="cart-item">
            <div class="cart-item-image" style="background-image: url('${item.image}')"></div>
            <div class="cart-item-details">
              <div class="cart-item-name">${item.name}</div>
              <div class="cart-item-price">${item.price.toFixed(2)} ETB</div>
              <div class="quantity-controls">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                <span class="quantity">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
              </div>
            </div>
          </div>
        `).join('');
        checkoutBtn.disabled = false;
      }

      // Update totals
      const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      const deliveryFee = subtotal > 0 ? 3.99 : 0;
      const total = subtotal + deliveryFee;

      subtotalEl.textContent = `${subtotal.toFixed(2)} ETB`;
      deliveryFeeEl.textContent = `${deliveryFee.toFixed(2)} ETB`;
      totalEl.textContent = `${total.toFixed(2)}`;
      document.getElementById('checkoutTotal').textContent = `${total.toFixed(2)} ETB`;
    }

    // Toast Notification
    function showToast(message) {
      toast.textContent = message;
      toast.classList.add('show');
      setTimeout(() => {
        toast.classList.remove('show');
      }, 2500);
    }    

    // Checkout
    function openCheckout() {
      closeCart();
      document.getElementById('checkoutModal').classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeCheckout() {
      document.getElementById('checkoutModal').classList.remove('active');
      document.body.style.overflow = '';
    }

    function submitOrder(e) {
      e.preventDefault();
      const name = document.getElementById('name').value;
      
      // Show success state
      document.getElementById('checkoutForm').innerHTML = `
        <div class="order-success">
          <div class="success-icon">✓</div>
          <h3>Order Confirmed!</h3>
          <p>Thank you, ${name}! Your order is being prepared and will arrive in 30-40 minutes.</p>
          <button class="checkout-btn" onclick="resetOrder()">Order More Food</button>
        </div>
      `;

      // Clear cart
      cart = [];
      updateCart();
    }

    function resetOrder() {
      closeCheckout();
      // Reset form
      document.getElementById('checkoutForm').innerHTML = `
        <form id="orderForm" onsubmit="submitOrder(event)">
          <div class="form-group">
            <label for="name">Full Name</label>
            <input type="text" id="name" required placeholder="John Doe">
          </div>
          <div class="form-group">
            <label for="email">Email</label>
            <input type="email" id="email" required placeholder="">
          </div>
          <div class="form-group">
            <label for="phone">Phone Number</label>
            <input type="tel" id="phone" required placeholder="+1 (555) 000-0000">
          </div>
          <div class="form-group">
            <label for="address">Delivery Address</label>
            <textarea id="address" rows="2" required placeholder="123 Main St, Apt 4B"></textarea>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="cardNumber">Card Number</label>
              <input type="text" id="cardNumber" required placeholder="4242 4242 4242 4242">
            </div>
            <div class="form-group">
              <label for="expiry">Expiry</label>
              <input type="text" id="expiry" required placeholder="MM/YY">
            </div>
          </div>
          <div class="cart-totals" style="margin-top: 1.5rem; padding-top: 1.5rem; border-top: 1px solid var(--border);">
            <div class="cart-total-row total">
              <span>Total</span>
              <span id="checkoutTotal">$0.00</span>
            </div>
          </div>
          <button type="submit" class="checkout-btn" style="margin-top: 1rem;">Place Order</button>
        </form>
      `;
    }

    // Close modal on outside click
    document.getElementById('checkoutModal').addEventListener('click', (e) => {
      if (e.target.id === 'checkoutModal') {
        closeCheckout();
      }
    });

    if(searchBox.value == "" || searchBox.value !== "pizza" ||searchBox.value !== "sushi" ||
        searchBox.value !== "burger" || searchBox.value !== "dessert" ||searchBox.value !== "drinks" ||
        searchBox.value !== "salad"){
            var para = document.createElement("p");
            para.innerText = "Food not found";
            document.getElementById("menu").appendChild(para);
            para.classList.add("para");
    };