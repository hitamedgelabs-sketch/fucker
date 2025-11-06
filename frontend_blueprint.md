# Frontend Blueprint & UI Flow

## Product Vision
Build a three-role commerce system (Admin, Shopkeeper, Customer) where the Admin issues time-boxed product keys to activate shops, Shopkeepers manage products/customers and process orders, and Customers browse catalogs and place orders with unit-aware quantities. The app enforces licensing (150-day default), customer limits, and real-time order approvals. Everything is role-guarded, syncs over the network, and works with mock or real APIs.

## Roles, Relationships, Permissions
- **Admin ↔ Shopkeeper**: one-to-one (each shop has exactly one Admin record & activation key).
- **Shopkeeper → Customer**: one-to-many (Admin sets the max allowed customers).
- **Permissions**
  - **Admin**: read/write all shops, set customer limits, generate keys.
  - **Shopkeeper**: manage own shop profile, products, customers, and orders.
  - **Customer**: manage own profile, shop links, cart, and orders with their linked shops.

## Global Navigation & Route Guards
- **Unauthenticated** → Auth screens (Register/Login) or **Activation** (for Shopkeeper first run).
- **Post-auth role router**:
  - Admin → `/admin/*`
  - Shopkeeper → `/shop/*`
  - Customer → `/customer/*`
- **Guards**:
  - Shopkeeper blocked if key expired (read-only UI + banner; order actions disabled).
  - "Add Customer" blocked when limit reached (modal explains to contact Admin).
  - Unknown role → role picker.

## UI Flow
### First-run & Activation (Shopkeeper)
```
Splash → Role Picker (Shopkeeper | Customer | Admin)
If Shopkeeper (first run) → Activation Screen
  - Enter 16-char Product Key → Verify
    - Success → Store expiry; show Countdown → Proceed to Auth
    - Fail → Error toast; stay
If Customer/Admin → proceed to Auth
```

### Authentication (All Roles)
```
Login ↔ Register ↔ Forgot Password
- Email/Username + Password
- Client-side validation + toasts
On success → Role Dashboard
```

### Admin App
```
/admin/dashboard
  - KPIs: total shops, last month added, this month added
  - Trend mini-charts

/admin/shops
  - Grid/List of shops: name, address, contact, days-to-expiry chip
  - Search/Filter/Sort

/admin/shops/:shopId
  - Shop profile (read-only): name, address, contact
  - Activation card: expiry date, countdown
  - Customer Limit control (default 150; edit up to 1000) [Save]
  - Generate Product Key:
      - Pick expiry (days) → Generate 16-char key → Save
  - CTA: Copy key
/admin/profile
  - Admin info + change password
```

### Shopkeeper App
```
/shop/home
  - Activation status + days remaining
  - Quick stats: Pending | Approved Today | Rejected Today
  - Notifications feed (filters)

/shop/products
  - Product list with search/sort
  - Add Product (+):
      - Name, Base Price, Offer Price (optional)
      - Unit: Piece | Gram | Kilogram | Liter
      - Photo upload
  - Edit/Delete product

/shop/customers
  - List: name, since date, order count
  - Add Customer:
      - Show Customer App Download Link (share)
      - Generate Customer PIN (copy/share)
  - View Customer:
      - Profile summary + recent orders

/shop/orders
  - Tabs: Pending | Approved | Rejected
  - Order card: items, totals, customer info
  - Actions: Approve / Reject → toast + status change

/Shop/profile-settings
  - Shop photo/logo, name, address, contact
  - Daily offer/status text
  - Change password
  - **If expired**: banner + disable product/order actions
```

### Customer App
```
/customer/home
  - Cards of linked shops (referred or added via code)
  - Open a shop → Catalog:
      - Products with price/offer, photo
      - Quantity inputs:
          - PIECE: stepper (+/–)
          - GRAM/KG: numeric grams input (helper convert kg↔g)
          - LITER: numeric ml input (helper convert L↔ml)
      - Add to Cart → cart badge updates
  - Cart drawer:
      - Items, quantities, line totals, subtotal
      - Send to Shop → order placed → status chip (Pending)

/customer/shops
  - List linked shops with Delete
  - Add Shop: enter Shop Code → link

/customer/profile
  - Name, address, phone, profile photo
  - Save + toasts
```

## Screens & Key Components
### Shared
- **Auth Forms**: inputs, validation, error banners, loading states.
- **Toasts/Dialogs**: success, error, confirm delete/reject, limit reached.
- **Empty/Skeleton States**: lists and detail pages.
- **Nav**: tab bar (mobile) or sidebar (web) per role.

### Shopkeeper-specific
- **Activation Banner** (sticky top with countdown).
- **Unit-Aware Quantity Component** (for catalog preview/testing).
- **Order Decision Modal** (Approve/Reject with optional note).

### Admin-specific
- **Expiry Countdown Pill** (color by urgency).
- **Customer Limit Stepper** with hard min/max and server errors.

### Customer-specific
- **Cart Drawer/Sheet** with edit inline quantities and recalculated totals.

## Data & Domain Rules
### Units & Conversion
- **API base units**:
  - PIECE → integer pieces
  - GRAM/KG → send **grams** as integer
  - LITER → send **milliliters** as integer
- UI converts KG↔G and L↔ML for input/display.

### Expiry & Locking
- Activation duration: default 150 days (customizable by Admin when generating a key).
- When expired:
  - Shopkeeper UI becomes read-only for sensitive actions (product CRUD, order approval).
  - New orders auto-reject on server or blocked on client with message “Key expired — contact Admin”.

### Customer Limits
- Admin sets limit (default 150; up to 1000).
- Shopkeeper “Add Customer” disabled at limit with explanatory modal.

## Frontend State & Networking
- **Local UI State**: nav, modals, form drafts, cart contents.
- **Server State**: auth profile, shop, products, customers, orders, notifications, activation.
- **Caching/Sync**: refetch on focus; polling (10–15s) for notifications/orders or mock WebSocket.
- **Error Strategy**: optimistic updates with rollback for product edits and order decisions; strict for activation, limits, and key generation.

## Suggested Data Models
- **Product**: id, name, basePrice, offerPrice?, unit, imageUrl?, createdAt, updatedAt
- **Shop**: id, name, address, contact, photoUrl?, dailyOfferText?, activation{expiresAt,isExpired,keyLast4?}, customerLimit, customersCount
- **CustomerProfile**: id, name, address, phone, avatarUrl?, email
- **OrderItem**: productId, productName, unit, quantity (base units), unitPrice, lineTotal
- **Order**: id, shopId, customerId, items[], subtotal, status(PENDING|APPROVED|REJECTED), createdAt, decidedAt?
- **Notification**: id, kind(ORDER_CREATED|ORDER_STATUS_CHANGED), orderId, seen, createdAt

## API Contracts
### Auth
- `POST /auth/register {email, password, role}` → `{token, profile}`
- `POST /auth/login {email, password}` → `{token, profile}`
- `POST /auth/logout` → `204`

### Activation
- `POST /activation/verify {productKey}` → `{valid, shop, expiresAt}`
- `GET /shops/:id/activation` → `{expiresAt, isExpired}`

### Admin
- `GET /admin/shops` → `Shop[]`
- `GET /admin/shops/:id` → `Shop`
- `PATCH /admin/shops/:id/customer-limit {limit}` → `Shop`
- `POST /admin/shops/:id/product-key {days}` → `{productKey, expiresAt}`

### Shopkeeper
- `GET /shopkeeper/me` → `Shop`
- `GET /products` → `Product[]`
- `POST /products` `Product` → `Product`
- `PATCH /products/:id` `Partial<Product>` → `Product`
- `DELETE /products/:id` → `204`
- `GET /customers` → `CustomerProfile[]`
- `POST /customers {name,email,phone}` → `{customer, pin, downloadUrl}`
- `GET /orders?status=PENDING` → `Order[]`
- `POST /orders/:id/approve` → `Order`
- `POST /orders/:id/reject` → `Order`

### Customer
- `GET /catalog/:shopId/products` → `Product[]`
- `POST /cart/checkout {shopId, items:OrderItem[]}` → `{orderId, status:'PENDING'}`
- `GET /orders/:id` → `Order`
- `GET /me/shops` → `Shop[]`
- `POST /me/shops {shopCode}` → `Shop`
- `DELETE /me/shops/:id` → `204`

### Notifications (mock)
- `GET /notifications` → `Notification[]` (poll every 10–15s or via socket)

## Edge Cases & UX Rules
- **Expired Key**: global banner + disable sensitive actions; catalog still viewable (configurable).
- **Network Loss**: queue cart submission and product edits; show offline tag; retry when online.
- **Validation**:
  - Offer price ≤ base price.
  - Positive numbers; units required; photos size/type checks.
- **Destructive Actions**: confirmation dialogs (delete product/shop; reject order).
- **Accessibility**: labeled inputs, focus states, keyboard navigation.

## Example User Journeys
1. **Activate & Sell**: Admin generates 150-day key → Shopkeeper activates → Adds products → Refers customer with PIN → Customer installs, links shop, orders → Shopkeeper approves → Customer sees “Approved”.
2. **Renewal**: Key expires → Shopkeeper sees lock banner → Admin generates 60-day key → Shop re-unlocks → Orders resume.
3. **Customer Limit**: Admin reduces limit to 50 → Shopkeeper at 50 cannot add more → Sees modal to contact Admin.

## Acceptance Criteria
- Role-guarded routes; wrong role can’t access others’ areas.
- Shopkeeper activation with countdown; lockout on expiry.
- Product CRUD with units + photo upload; list with search/sort.
- Customer link via PIN or Shop Code; limit enforcement.
- Cart with unit-aware quantities and accurate totals.
- Order flow with notifications; Approve/Reject updates both sides.
- Admin KPIs, manage shops, set limits, generate/save product keys.

## Non-Functional Notes
- **Responsive**: mobile-first; desktop layouts for admin dashboards.
- **Performance**: list virtualization for big product catalogs.
- **Config**: environment toggle for mock vs real API; polling interval constants.
- **Theming**: light/dark ready; i18n scaffolding optional.

## Next Steps
- Optionally convert this blueprint into a one-page requirements document or clickable wireflow as needed.
