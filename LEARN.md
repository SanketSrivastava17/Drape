# Learning notes

## Step 0: The plan
1. **What and why:** A plan for the store: folders, tables and build order. Deciding this first avoids rebuilding later.
2. **Files:** `CLAUDE.md` holds the plan and rules. `LEARN.md` holds these notes.
3. **Data flow (planned):** You tap "Add to cart" → the Next.js server checks who you are → Supabase saves a row in `cart_items` → the screen updates.
4. **Approach:** One folder per feature, so cart code stays in `cart/`. Alternative: group by file type (all components together), which is simpler at first but harder to navigate as the app grows.
5. **Q: Why are sizes in a separate table?** One product has many sizes, and each size has its own stock.
   **Q: Why does an order store the price again?** The product's price may change later, but an old order must not.

## Step 1: Setup and design system
1. **What and why:** The empty shop: logo, header, menu, footer and reusable parts. Building the parts once keeps every page consistent.
2. **Files:** `src/styles/tokens.css` holds colours, fonts and spacing. `src/components/ui/` holds buttons, cards, inputs and the logo. `src/components/layout/` holds the header, menu and footer. `src/app/` holds the pages, and `tests/` holds automatic checks.
3. **Data flow:** You open a page → the Next.js server sends ready-made HTML → the browser shows it. There is no database yet.
4. **Approach:** Our own small parts, with Base UI handling keyboard and screen-reader behaviour. Alternative: a ready-made kit like Material UI, which is quicker but looks like many other sites.
5. **Q: What is a design token?** A named value, such as "indigo". Change it once and the whole site updates.
   **Q: Why does only the mobile menu say "use client"?** It opens and closes in the browser, so it needs browser code. Our other parts mostly don't, which keeps pages fast.

### Step 1 in depth (assumes you know nothing)

**The big picture.** Think of a real shop. Before selling clothes you need a building, paint, shelves and a signboard. Step 1 built those. Step 2 adds the clothes.

**The languages**
- **HTML** is what is on the page: headings, buttons, text.
- **CSS** is how it looks: colours, sizes, spacing.
- **JavaScript** is what it does: a menu opening when you tap it.
- **TypeScript** is JavaScript that also checks the kind of each value. If a price must be a number and you give it a word, it warns you before customers see a bug.

**The tools**
- **Node.js** runs JavaScript on your computer, outside the browser.
- **npm** downloads code other people wrote (packages). `package.json` is the shopping list; `node_modules` is where the packages are kept.
- **React** builds pages from reusable pieces called components.
- **Next.js** is built on React. It turns folders into web pages and runs our server code.
- **Tailwind** lets us style with small class names, such as `bg-indigo` for an indigo background.
- **Base UI** supplies tricky behaviour, such as a menu that closes with the Escape key.

**Server and browser.** The browser is the customer; the server is the kitchen. The customer asks for a page, the kitchen prepares it and sends it out. Secrets such as passwords and AI keys stay in the kitchen.

**The checks**
- **Lint** is a spell-checker for code. It reads the code without running it and points out likely mistakes. Run: `npm run lint`
- **Unit test** checks one small thing alone. Ours checks that text colours are readable on their backgrounds. Run: `npm test`
- **Build** turns our code into the fast, final version for real visitors. It stops if there is a serious mistake. Run: `npm run build`
- **Browser (end-to-end) test** has a robot open Chrome and use the site like a person. Run: `npm run test:e2e` after a build.

**One colour, followed through the code**
1. `tokens.css` says `--color-indigo: #1f2a5c`. That code is the exact shade.
2. Tailwind reads it and creates the class `bg-indigo`.
3. `button.tsx` uses `bg-indigo` for the main button.
4. Every page uses that same button. Change step 1 and every button changes.

**Opening the home page**
1. The browser asks the server for `/`.
2. Next.js finds `src/app/(shop)/page.tsx`. Brackets in a folder name mean "for organising only", so `(shop)` is not in the address.
3. `layout.tsx` wraps the page with the header above and the footer below.
4. The browser receives finished HTML and shows it quickly.
5. A little JavaScript then loads so the mobile menu can open.

## Step 2: Database and 20 products

**What and why.** Step 1 was an empty shop. Step 2 adds the storeroom (the database), puts 20 products in it, and builds a page that shows them.

**What a database is.** A set of tables, like sheets in Excel. Each table holds one kind of thing. A **row** is one item. A **column** is one detail about it. Unlike Excel, it can enforce rules and serve many people at once.

**Files**
- `supabase/migrations/0001_catalogue.sql`: tables for products, sizes, photos and collections
- `supabase/migrations/0002_shopping.sql`: wishlist, cart, addresses and orders
- `supabase/migrations/0003_try_on.sql`: measurements, body photos and try-on jobs
- `supabase/seed.sql`: the 20 products
- `src/lib/env.ts`: reads the secret settings and complains clearly if one is missing
- `src/lib/supabase/public.ts`: opens the connection to the database
- `src/lib/price.ts`: turns 249900 into ₹2,499
- `src/features/catalog/queries.ts`: asks the database for products
- `src/features/catalog/types.ts`: describes what a product must look like
- `src/features/catalog/components/`: the product card and grid
- `src/app/(shop)/products/page.tsx`: the page at `/products`
- `src/app/error.tsx`: the friendly page shown when something breaks

**How the tables connect.** A dress comes in five sizes. Instead of writing the dress five times, we write it once in `products`, then add five rows in `product_variants`. Each of those rows stores the dress's id. That stored id is a **foreign key**: it points to a row in another table.

**Data flow: opening /products?department=women**
1. The browser asks our server for the page. The part after `?` is a message: "only women".
2. `page.tsx` checks that message. Anything other than "women" or "men" is ignored, because anyone can type anything in the address bar.
3. Grey placeholder boxes appear straight away, so the page never looks frozen.
4. `getProducts("women")` asks Supabase: give me the women's products with their photos, newest first.
5. The database checks its security rules, then replies.
6. Zod checks that each product has a name, a price and at least one photo.
7. The grid makes one card per product, and the finished page replaces the grey boxes.

**Three decisions worth explaining**
- **Prices are stored in paise.** Computers are slightly wrong with decimals: in JavaScript, 0.1 + 0.2 gives 0.30000000000000004. Whole numbers are exact, so ₹2,499 is stored as 249900.
- **Security lives inside the database.** Row Level Security checks every request, row by row: "is this row yours?" Even if our website code has a mistake, one shopper can't read another's cart or photos.
- **Shoppers can't write to orders.** Otherwise someone could set their own total to ₹1. Only our server may do that.

**Why Supabase, and an alternative.** It gives a PostgreSQL database, login and private file storage in one place. The alternative, MongoDB, stores loose documents instead of linked tables. A shop has many links (orders to sizes to products), which suits tables better.

**Questions someone might ask**
- **Q: What if the database is down?** The visitor sees "This page didn't load" with a Try again button. The technical reason goes to our logs, not to the visitor.
- **Q: Do you ask the database on every visit?** No. The answer is kept for about a minute and reused. That is caching. A price change may take a minute to appear.

**Important terms**
- **SQL:** the language for talking to a database. `select name from products` means "show me every product name".
- **PostgreSQL:** the database program Supabase runs for us.
- **Schema:** the design of the tables: which columns exist and which rules apply.
- **Migration:** a numbered file that changes the schema. Run in order, the files rebuild the same database anywhere.
- **Seed:** starter data, here our 20 products.
- **Primary key:** the unique id of a row, like a roll number.
- **Foreign key:** a column that points to a row in another table.
- **Index:** like the index of a book. It finds rows without reading the whole table.
- **Query:** a question sent to the database.
- **API:** an agreed way for two programs to talk, like a waiter carrying orders to the kitchen and food back.
- **HTTP request and response:** the message a browser sends, and the reply it gets.
- **Status code:** a number in the reply. 200 is fine, 404 is not found, 500 means the server had a problem.
- **URL and query string:** the address, and the `?department=women` part that carries extra details.
- **Environment variable:** a setting kept outside the code, in `.env.local`, so keys are never shared with the code.
- **Validation:** checking data before trusting it. We use Zod.
- **Cache:** a saved answer, reused to be faster.
- **Skeleton:** grey shapes shown while content loads.
- **Async / await:** "this takes time; wait for it here". Used for database calls.
- **Server Component:** a component that runs on our server, so it can use the database safely. **Client Component:** one that also runs in the browser, for taps and typing.

### Step 2, part 2: Going live on Supabase
**What happened.** The database design was only files on this computer. We created a real database in Mumbai and ran those files there.

**How it was done**
1. You logged in, which saved an access token on this computer.
2. We created an organisation (a folder for projects) and a project (the actual database), both called `drape`.
3. We did a **dry run**: a rehearsal that lists what would change without changing anything.
4. We ran the three migrations in order, then the seed file with the 20 products.
5. We saved the project address and publishable key in `.env.local`.
6. We tested as a stranger would: products could be read, all ten private tables were blocked, and changing a price was refused.

**Important terms**
- **Cloud:** someone else's computers, rented over the internet. Our database runs there, so it works even when your laptop is off.
- **Region:** the city where those computers are. Mumbai is close to Indian shoppers, so replies travel a shorter distance.
- **Latency:** the waiting time for a message to go there and come back.
- **Publishable key:** says "I am the DRAPÉ website". It only opens what a visitor may see.
- **Secret key:** ignores all the security rules, like a master key. It must never reach the browser or be shared.
- **401:** the status code for "you have not proved who you are". The private tables gave this reply.
- **CLI:** a program you control by typing.
- **Local and production:** local is the copy on your computer; production is the real one people use.

**Q: What if someone steals the publishable key?** They can only read the public catalogue, which anyone can see on the site anyway. The security rules in the database protect everything else.
**Q: Why Mumbai?** It is near our shoppers, so pages get their data faster.

## Step 3: The home page

**What and why.** The home page is the shop window. In a few seconds it must say what the shop is, make people want to look, and give them somewhere to go. It has four parts: the hero, collections, trending products, and a band announcing try-on.

**Files**
- `src/app/(shop)/page.tsx`: the home page. It gets the data and puts the four parts in order
- `src/features/home/components/hero.tsx`: the big first section
- `src/features/home/components/try-on-band.tsx`: the yellow "You are the model" section
- `src/features/catalog/components/collection-row.tsx`: the three hanging collections
- `src/features/catalog/components/trending.tsx`: one big product with smaller ones around it
- `src/app/(shop)/collections/[slug]/page.tsx`: one file that makes the page for every collection
- `src/features/catalog/queries.ts`: two new questions for the database, trending and collections
- `src/components/ui/stitch-frame.tsx`: the stitches that sew themselves around the hero photo
- `src/components/ui/woven-label.tsx`: the small cloth tag
- `tests/e2e/home.spec.ts`: a robot that checks the home and collection pages

**Data flow: opening the home page**
1. When we run the build, our server asks Supabase two questions at the same time: which products are trending, and what are the collections?
2. It uses the answers to write the finished HTML page and keeps it ready.
3. A visitor asks for `/`. The server hands over the ready page straight away, without asking the database.
4. About once a minute, if people are visiting, the server makes a fresh copy in the background. So a price change shows up shortly after, and nobody waits for it.

It is like a bakery. Baking each loaf after a customer orders is slow. Baking before opening and refreshing the shelf during the day is fast.

**Real code: asking two questions at once**

    const [trending, collections] = await Promise.all([getTrendingProducts(), getCollections()]);

`await` means "wait for the answer". `Promise.all` means "ask all of these together and wait until every answer is back". If each takes 1 second, asking together takes about 1 second instead of 2.

**Real code: one file, many pages**
The folder name `[slug]` has square brackets, which mean "this part of the address can change". `/collections/wedding-guest` and `/collections/off-duty` both use the same file. The file reads the slug from the address and fetches that collection. A new collection in the database gets a page without new code.

**Real code: choosing from the data, not typing it twice**
The hero's name and price come from the database. If we typed "₹3,299" into the page, it would become wrong the day the price changed. This idea is called a **single source of truth**.

**Why this approach, and an alternative.** We prepare pages in advance (static rendering). The alternative is building the page freshly for every visitor (dynamic rendering). That suits personal pages such as the cart, but it is slower and asks the database far more often. The home page is the same for everyone, so preparing it once is better.

**Design decisions**
- The hero photo sits on a cloth hem with stitches, like a patch sewn on. That makes it look like DRAPÉ and not like any shop.
- The collections have three different widths, like cloths hanging from a line. Three equal boxes would look like a template.
- Collection covers show the cloth close up, so the same photo doesn't repeat down the page.
- Only one thing moves by itself: the stitching. Too much movement is tiring.

**Questions someone might ask**
- **Q: What if a trending product is removed from the database?** The page adjusts at its next refresh. If the hero product stops trending, the first trending product takes its place.
- **Q: Why does the try-on section say "opening soon"?** It isn't built yet. Promising something that doesn't work loses trust.

**Important terms**
- **Hero:** the large first section of a page.
- **CTA (call to action):** the button we most want people to press, such as "Shop women".
- **Above the fold:** what you see before scrolling. The term comes from folded newspapers.
- **Static rendering:** making the page before anyone asks for it.
- **Dynamic rendering:** making the page at the moment someone asks.
- **Revalidation:** replacing a saved page with a fresh one after some time.
- **Route:** an address on the site and the file that answers it.
- **Dynamic route:** one file that answers many addresses, written with square brackets.
- **Slug:** the readable name in an address, such as `wedding-guest`.
- **Props:** the information handed to a component, like filling in a form. `<Hero product={...} />` hands the hero its product.
- **Conditional rendering:** showing something only if it exists. If there are no trending products, that section is left out.
- **Responsive design:** one page that rearranges itself for phone, tablet and computer.
- **Breakpoint:** the width where the layout changes. In Tailwind, `md:` means "from 768px wide".
- **Grid:** a CSS layout of rows and columns, like a table you can stretch things across.
- **Lazy loading:** downloading a photo only when you scroll near it, which saves mobile data.
- **Preload:** the opposite: asking for the hero photo first, because it is seen first.
- **Image optimisation:** Next.js sends a small photo to a phone and a larger one to a big screen.
- **SVG:** a picture made of lines and shapes instead of dots, so it stays sharp at any size. The stitches are SVG.
- **Reduced motion:** a phone or computer setting for people who feel unwell from movement. Our animations switch off for them.
- **Alt text:** words describing a photo, read aloud to people who can't see it.

### Step 3 again: example, technical meaning, and our project

**1. Static rendering**
- *Example:* a bakery bakes bread before opening, so customers don't wait.
- *Technical:* the server creates a page's complete HTML at build time, before any request. Each visitor gets the same saved file. It works only when the page doesn't depend on who is visiting. Next.js also calls this **prerendering**.
- *Our project:* `npm run build` ran `src/app/(shop)/page.tsx`, fetched the products from Supabase, and saved the result as `.next/server/app/index.html` (about 73 KB). That file already contains "Marigold Embroidered Kaftan" and "₹3,299". In the build report, `○ /` means static.

**2. Dynamic rendering**
- *Example:* a restaurant cooks your dish after you order, because it depends on what you asked for.
- *Technical:* the server creates HTML when the request arrives, using details from that request: the query string, cookies or login.
- *Our project:* `/products` reads `?department=men` from the address, which is unknown until someone asks. We use a mix called **Partial Prerendering**: the header, footer and grey skeleton are static, and the products are **streamed** in after. The build report shows `◐`. `<Suspense fallback={<Loading />}>` marks the border between the two parts. On this computer, home took about 5 ms and /products about 25 to 36 ms.

**3. Caching and revalidation**
- *Example:* the bakery puts out a fresh tray during the day, and the old tray stays out until the new one is ready.
- *Technical:* a cache stores a result for reuse. Revalidation replaces it after a set time. **Stale-while-revalidate** means: serve the old copy now and make a new one in the background. For whole pages, Next.js calls this **ISR** (Incremental Static Regeneration).
- *Our project:* each function in `queries.ts` starts with `"use cache"` and `cacheLife("minutes")`. The server's reply carries `Cache-Control: s-maxage=60, stale-while-revalidate=3540`: fresh for 60 seconds, then the old copy may be served for up to 59 more minutes while a new one is made.

**4. Parallel requests**
- *Example:* put rice and dal on two burners together instead of one after the other.
- *Technical:* a database call is **asynchronous**: JavaScript gets a **Promise**, an object standing for a result that will arrive later. `await` pauses that function until it arrives. `Promise.all` waits for several at once, so the total is the slowest one, not the sum. If one fails, the whole thing fails.
- *Our project:* `const [trending, collections] = await Promise.all([getTrendingProducts(), getCollections()]);`

**5. Dynamic routes**
- *Example:* one blank certificate; only the name changes.
- *Technical:* Next.js uses **file-based routing**: folders become addresses. A folder in square brackets is a **route parameter**, and its value reaches the page as `params`. `generateStaticParams` lists the known values so those pages can be made at build time.
- *Our project:* `collections/[slug]/page.tsx` made three files: `wedding-guest.html`, `outer-layer.html` and `off-duty.html`. If no collection matches, `notFound()` shows the not-found page.

**6. Components and props**
- *Example:* a rubber stamp: same shape, different ink.
- *Technical:* a component is a function that receives an object of inputs (**props**) and returns the interface, written in **JSX**, which looks like HTML inside TypeScript.
- *Our project:* `ProductCard` receives `product`, `heading` and `featured`. The big Poppy Belted Dress and the small cards are the same component; the first gets `featured={index === 0}`.

**7. Single source of truth**
- *Example:* one class timetable on the notice board, not thirty handwritten copies.
- *Technical:* each fact is stored in one place and read from there, so copies can't disagree.
- *Our project:* the kaftan's price is only in the `products` table, as 329900 paise. The hero and every card read it from there, and `formatPrice()` turns it into ₹3,299.

**8. Responsive layout**
- *Example:* the same furniture arranged differently in a small room and a large hall.
- *Technical:* **media queries** apply CSS only at certain widths. **CSS Grid** divides space into rows and columns, and items can span several. **Mobile-first** means the plain style is for phones, and larger screens add changes.
- *Our project:* `grid-cols-2 md:grid-cols-4` means two columns, then four from 768px. The big card uses `col-span-2 md:row-span-2`.

**9. Image optimisation**
- *Example:* send a passport photo to someone who needs a passport photo, not a wall poster.
- *Technical:* the server makes several widths in a smaller format (**WebP**). The browser reads the `srcset` and `sizes` information and picks one. **Lazy loading** delays photos that are off screen; **preload** asks for the most important one first.
- *Our project:* Next.js's `<Image>` does this. The kaftan photo is about 83 KB. The 384px version is about 9 KB and the 828px version about 26 KB. The hero uses `preload`; the other 17 are lazy.

**10. The stitching animation**
- *Example:* a stencil sliding away to uncover a drawing that is already there.
- *Technical:* the stitches are an **SVG** rectangle with a dashed outline (`stroke-dasharray`). A **mask** hides it. A CSS **keyframe animation** changes `stroke-dashoffset` from 1 to 0, so the mask uncovers the stitches around the edge. It needs no JavaScript.
- *Our project:* `stitch-frame.tsx` draws it and the `sew` rule in `globals.css` moves it for 2.2 seconds. The media query `prefers-reduced-motion` makes it finish instantly for people who switch movement off.

## Steps 1 and 2 again: example, technical meaning, and our project

**1. Client, server and HTTP**
- *Example:* a customer orders, the waiter carries the order, the kitchen sends food back.
- *Technical:* the **client** (browser) sends an **HTTP request** with a method and an address. `GET` means "give me this". The **server** returns an **HTTP response** with a status code, headers and a body. 200 is success, 401 not allowed without proof of identity, 404 not found, 500 server fault.
- *Our project:* opening `/products?department=men` sends `GET /products?department=men` to our Next.js server. The server sends a second request to Supabase, so our server is the client in that conversation.

**2. Packages and npm**
- *Example:* a chef buys flour instead of growing wheat.
- *Technical:* a **package** is published, reusable code. **npm** downloads it. `package.json` lists what we need, `package-lock.json` records the exact versions, and `node_modules` holds the code. `dependencies` run the site; `devDependencies` only help us build and test it.
- *Our project:* `next`, `react`, `zod` and `@supabase/supabase-js` are dependencies. `eslint`, `vitest` and `typescript` are devDependencies. `npm run dev` runs the script named `dev`, which is `next dev`.

**3. TypeScript**
- *Example:* a plug that only fits the correct socket.
- *Technical:* **static typing**: every value has a type, checked before the code runs. The types are removed when the code becomes JavaScript, so they add nothing to the page.
- *Our project:* `formatPrice(paise: number)` accepts only a number. `formatPrice("2499")` would stop the build.

**4. Server and Client Components**
- *Example:* a printed menu needs nobody; a calculator needs someone pressing its buttons.
- *Technical:* a **Server Component** runs only on the server and sends its result, with no component code for the browser. A **Client Component**, marked `"use client"`, also runs in the browser, so it can hold **state** (values that change) and react to taps. **Hydration** is React attaching that behaviour to HTML that is already on the screen.
- *Our project:* only two files say `"use client"`: `mobile-menu.tsx` and `error.tsx`. The menu keeps its state in `const [open, setOpen] = useState(false);`. When `open` changes, React redraws the menu.

**5. Design tokens**
- *Example:* a paint shop's colour code: everyone who orders it gets the same shade.
- *Technical:* **CSS custom properties** (variables) hold design values under a name. Tailwind turns each one into classes.
- *Our project:* `--color-indigo: #1f2a5c;` in `tokens.css` creates `bg-indigo` and `text-indigo`. `--color-*: initial;` removes Tailwind's own colours, so nobody can use one that isn't ours by accident.

**6. Lint, tests and build**
- *Example:* a car is inspected on paper, part by part, then driven on a test track.
- *Technical:* **lint** is static analysis: it reads code without running it. A **unit test** runs one function and compares the result with the expected one. A **build** checks types and produces the fast version. An **end-to-end test** drives a real browser.
- *Our project:* ESLint, Vitest, `next build` and Playwright. One unit test says `expect(formatPrice(249900)).toBe("₹2,499")`. If someone breaks the formatter, it fails.

**7. Relational tables and keys**
- *Example:* a school keeps one list of students and one of marks, joined by roll number.
- *Technical:* a **primary key** identifies one row. A **foreign key** stores another row's primary key, and the database refuses a key that doesn't exist. **One-to-many**: one product, many sizes. **Many-to-many**: needs a third table in the middle, a **join table**. Not repeating facts is called **normalisation**.
- *Our project:* `product_variants.product_id references public.products (id)`. The Blue Windowpane Blazer is in both Wedding Guest and The Outer Layer, so `collection_products` holds one row for each pairing.

**8. SQL, queries and the API**
- *Example:* a library request slip: which shelf, which kind of book, in what order.
- *Technical:* **SQL** is the language for asking a relational database. Supabase also puts an **HTTP API** in front of it, so we ask with JavaScript and it is turned into SQL. The answer comes back as **JSON**, text made of names and values.
- *Our project:* `.from("products").select(...).eq("is_trending", true).order("created_at", { ascending: false })` means: from products, only trending ones, newest first.

**9. Migrations and seed**
- *Example:* numbered building plans: follow them in order and you get the same house.
- *Technical:* a **migration** is a versioned file that changes the schema. The database remembers which have run. A **seed** adds starting data.
- *Our project:* `0001_catalogue.sql`, `0002_shopping.sql`, `0003_try_on.sql`, then `seed.sql`. A migration that has run is never edited; we add 0004 instead, because the live database will not run 0001 again.

**10. Authentication, authorisation and Row Level Security**
- *Example:* a hotel checks your ID at reception, and your card then opens only your room.
- *Technical:* **authentication** is who you are. **Authorisation** is what you may do. **Row Level Security (RLS)** makes PostgreSQL apply a rule to every row on every request. Before that, a **grant** decides whether you may touch the table at all.
- *Our project:* `using (user_id = (select auth.uid()))` means "only rows whose user_id is the logged-in person". A stranger asking the live database for `cart_items` got `401 permission denied for table cart_items`. On the test copy, person B asked for carts and got 0 rows, even though A had one.

**11. Environment variables and keys**
- *Example:* the shop key stays with the owner and isn't printed on the shop's poster.
- *Technical:* **environment variables** are settings given to a program from outside its code. `.gitignore` keeps their file out of shared code. In Next.js, only names starting with `NEXT_PUBLIC_` are sent to the browser.
- *Our project:* `.env.local` holds `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY`, with no `NEXT_PUBLIC_`. `import "server-only"` stops the build if browser code tries to use those files. We searched the browser files for the key and found it in none.

**12. Validation**
- *Example:* a guard checks tickets at the gate, even for people who look honest.
- *Technical:* TypeScript checks our code before it runs, but it can't check data that arrives while it is running. **Runtime validation** checks the real values against a **schema**.
- *Our project:* `departmentSchema = z.enum(["women", "men"])` accepts only those two words. `?department=nonsense` is ignored and everything is shown. Database replies are checked with `productSummarySchema`.

**13. Money as whole numbers**
- *Example:* count coins, not fractions of a note.
- *Technical:* computers store decimals in binary **floating point**, which can't hold values like 0.1 exactly. JavaScript gives `0.1 + 0.2 = 0.30000000000000004`. Whole numbers of this size are exact.
- *Our project:* `price int` stores 249900 paise. `formatPrice` divides by 100 only when showing it.

**14. Loading and error states**
- *Example:* a shop shows "back in 5 minutes" instead of a locked door with no sign.
- *Technical:* **Suspense** shows a **fallback** until the data is ready. An **error boundary** catches a failure in one part and shows a replacement, so the whole site doesn't go blank.
- *Our project:* `<Suspense fallback={<Loading />}>` shows grey boxes the same size as the cards, so nothing jumps. That jumping is called **layout shift**. `error.tsx` shows "This page didn't load" with a Try again button.

## Step 4: Filters, sorting and search

**What and why.** With 20 products you can scroll. With 2,000 you can't. Filters, sorting and search help a shopper reach the few things they want.

**Files**
- `supabase/migrations/0004_search.sql`: adds the search column and its index
- `src/features/catalog/filters.ts`: the list of choices, and writing them into the address
- `src/features/catalog/parse-filters.ts`: reading and checking the address
- `src/features/catalog/queries.ts`: asks the database for matching products and the available choices
- `src/features/catalog/components/`: filter boxes, phone panel, sort menu, tags and the list that joins them
- `src/features/search/components/search-box.tsx`: the search field
- `src/app/(shop)/search/page.tsx`: the page at `/search`
- `tests/`: checks for filters and search

**Data flow: ticking "Red"**
1. The box ticks at once.
2. The address changes to add `colour=Red`.
3. The server reads and checks the address.
4. It asks Supabase for matching products.
5. It sends back the new list, and the page updates without reloading.

**1. URL state**
- *Example:* a written shopping list you can hand to a friend, instead of one in your head.
- *Technical:* the choices are stored in the query string, the part of the address after `?`.
- *Our project:* `/products?department=women&colour=Red&sort=price-low`. Refreshing or sharing keeps the choices.

**2. Checking the address**
- *Example:* a form clerk ignores a nonsense entry and processes the rest.
- *Technical:* Zod checks each value against a schema. `.catch()` supplies a safe value instead of failing.
- *Our project:* `?sort=xyz` becomes "newest". A colour that doesn't exist is dropped.

**3. AND and OR**
- *Example:* "a shirt that is red or blue, and is in my size".
- *Technical:* different filters combine with AND. Choices inside one filter combine with OR.
- *Our project:* `query.in("colour", colour)` means "colour is any of these". Adding another condition narrows the result.

**4. Inner join**
- *Example:* only list students who have a marks record.
- *Technical:* a join combines linked tables. An inner join keeps a row only when a matching linked row exists.
- *Our project:* `product_variants!inner` with `.gt("available.stock", 0)`. The red dress is sold out in XS, so filtering by XS hides it.

**5. Full-text search and index**
- *Example:* the index at the back of a book.
- *Technical:* text is cut into root words (a `tsvector`), so "dresses" matches "dress". A GIN index lists which rows contain each word.
- *Our project:* a generated column, filled by the database itself. With only 20 products the index makes no difference you can feel; it matters when there are thousands.

**6. Debouncing**
- *Example:* a lift waits a moment after the last person enters before closing.
- *Technical:* delay an action until events stop for a set time.
- *Our project:* each letter cancels the previous timer. The search runs 350 ms after you stop.

**7. Optimistic updates**
- *Example:* a waiter says "noted" before the kitchen has cooked.
- *Technical:* show the expected result immediately while the server is still working.
- *Our project:* `useOptimistic` ticks the box at once.

**8. Where sorting happens**
- *Example:* the storeroom hands items over in price order; one odd sort you do at the counter.
- *Technical:* sorting in the database is best for large data. Sorting in server code is fine for small lists.
- *Our project:* price and newest sort in the database. Discount sorts in our server code, because there is no discount column. With many pages of products we would add one.

**Questions someone might ask**
- **Q: Why not keep filters in React state?** They would be lost on refresh and couldn't be shared.
- **Q: Can someone attack the database through the search box?** Only letters and numbers are kept, the text is limited to 60 characters, and the database rules still allow reading only.

**Important terms:** query string, URL state, full-text search, tsvector, GIN index, generated column, join, inner join, debounce, optimistic update, transition, drawer, accessible name, screen reader.

## Step 5: The product page (deep notes)

**What and why.** Until now a shopper could look but not touch. Now every card opens a page with photos, price, sizes, a size guide and similar products. Login, bag, payment and try-on all start from this page.

**Files**
- `src/app/(shop)/products/[slug]/page.tsx`: the page, one file for all 20 products
- `src/app/(shop)/products/[slug]/loading.tsx`: grey shapes while a page loads
- `src/features/catalog/queries.ts`: `getProduct` and `getSimilarProducts`
- `src/features/catalog/types.ts`: what a product and a size must look like
- `src/features/catalog/similar.ts`: chooses the "You may also like" products
- `components/product-gallery.tsx`, `size-picker.tsx`, `size-guide.tsx`, `price-tag.tsx`
- `product-card.tsx` and `hero.tsx`: now link to the product
- `tests/e2e/product.spec.ts`, `tests/unit/similar.test.ts`

**The journey of one click**
1. The card's link is visible on screen, so the browser fetches that page early (prefetch).
2. You click.
3. The address becomes `/products/poppy-belted-dress`.
4. The browser photographs the old screen, React draws the new one, and the browser animates between them.
5. React attaches the tap behaviour to the size picker.

### 1. Dynamic route
- *Example:* one report card design, filled with different names.
- *Technical:* a folder in square brackets matches any value and passes it as `params`.
- *Why:* without it, 20 products need 20 files.
- *Our code:*
```tsx
export async function generateStaticParams() {
  return (await getProducts(parseFilters({}))).map(({ slug }) => ({ slug }));
}
export default async function ProductPage({ params }: Props) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();
```
  Line 2 lists every slug, so the build makes 20 pages in advance. `(await params).slug` reads the address. `notFound()` stops here and shows the not-found screen.

### 2. One query with linked data
- *Example:* a librarian brings the book, its photos and the copy count in one trip.
- *Technical:* embedding follows foreign keys and returns nested objects and lists.
- *Why:* three separate trips to Mumbai would be slower.
- *Our code:*
```ts
.select(`${productFields}, description, fabric, colour,
  category:categories!inner(name, department),
  variants:product_variants(size, stock, ...)`)
.eq("slug", slug)
.maybeSingle();
```
  `category:categories` means "follow the link to categories and call it category". `.eq` means "where slug equals". `maybeSingle` means "one row, or nothing".

### 3. State
- *Example:* the shopkeeper remembers "size M" while you talk.
- *Technical:* a value a component keeps between renders. Changing it makes React run the component again.
- *Why:* an ordinary variable would reset, and the screen wouldn't update.
- *Our code:*
```tsx
const [size, setSize] = useState(only);
const chosen = variants.find((variant) => variant.size === size);
<input type="radio" checked={size === variant.size}
       onChange={() => setSize(variant.size)} />
```
  Only `size` is stored. `chosen` is worked out from it each time, so the two can never disagree. This is called derived state.

### 4. Radio buttons and accessibility
- *Example:* the buttons on an old radio: pressing one releases the others.
- *Technical:* native radio inputs with one `name` form a group. The browser gives arrow-key movement and screen reader announcements free.
- *Why:* boxes made to look like buttons would not work by keyboard.
- *Our code:* the real input is hidden with `sr-only` and the `<label>` is styled. `has-checked:bg-indigo` colours the label when its input is chosen. `disabled` handles sold-out sizes.

### 5. Server and Client Components on one page
- *Example:* a printed page with one small calculator stuck on it.
- *Technical:* only Client Components send their code to the browser. The server passes them data as props, which must be plain data.
- *Our code:* the page is a Server Component. `size-picker.tsx` and `size-guide.tsx` start with `"use client"`.

### 6. Stretched link
- *Example:* a whole poster that acts as a doorbell, with one label saying where it goes.
- *Technical:* the link's `::after` layer is positioned over the whole card, which is `relative`.
- *Why:* wrapping the card in a link would make a screen reader read price and brand as the link's name.
- *Our code:* `className="after:absolute after:inset-0"`.

### 7. Shared element transition and prefetch
- *Example:* a film shot where the same object moves, so you don't lose track of it.
- *Technical:* React's `ViewTransition` gives a photo on both pages the same name. The browser animates from the old position and size to the new one.
- *Why prefetch:* if the next page isn't ready at the click, there is no destination photo to grow into.
- *Our code:* `<ViewTransition name={photoName(product.slug)} share="morph">` and `<Link prefetch={true}>`. It lasts 400ms. Reduced-motion settings switch it off.

### 8. Modal dialog
- *Example:* a shop assistant holds up a size chart; you read it before carrying on.
- *Technical:* a modal keeps keyboard focus inside, closes with Escape and returns focus to the button.
- *Our code:* Base UI's `Dialog`, with a real `<table>` whose `th` headers name each row and column.

### 9. Stale data and race conditions
- *Example:* a "3 left" sign that nobody has updated.
- *Technical:* a cached copy may be old. Two buyers acting together on the last item is a race condition.
- *Our project:* stock shown here is cached. After a quiet period the first visitor may see an older copy. Step 8 must check real stock inside the database when paying.

### 10. Pure functions
- *Example:* a calculator: same input, same answer.
- *Technical:* a function that only uses its inputs and changes nothing outside. It is easy to test.
- *Our code:* `pickSimilar` puts the same category first, then the rest of the department, and leaves out the current product.

**Questions someone might ask**
- **Q: Why is the chosen size not in the address?** It is a short-lived personal choice. Filters describe a list you may share.
- **Q: Why are the buttons switched off?** The bag and try-on are not built yet, and a button that does nothing looks broken.

**Important terms:** route, dynamic route, slug, params, prefetch, embedding, state, render, derived state, props, radio group, accessibility, screen reader, modal, focus, view transition, stale data, race condition, pure function.

## Step 6: Login (deep notes)

### What was built and why
Sign up, log in, log out, forgotten password, an account page, and a header icon that knows you.
The wishlist, bag, orders and try-on photos belong to one person, so the shop must first know who that is.

### The journey of one login, through real code
Screen -> our server -> Supabase -> cookie -> next page.

1. **The form** (`features/auth/components/auth-form.tsx`). One component draws all five forms.
   `form.handleSubmit(...)` first runs the Zod rules in the browser. Only if they pass does it call the action.
2. **The server action** (`features/auth/actions.ts`):

       export async function login(values: unknown, next: string) {
         const input = loginSchema.safeParse(values);     // 1. check again
         if (!input.success) return INVALID;
         const supabase = await createSessionClient();    // 2. connection that can set cookies
         const { error } = await supabase.auth.signInWithPassword(input.data); // 3. ask Supabase
         if (error) return { error: explain(error) };     // 4. a plain message
         redirect(safeNextPath(next), "replace");         // 5. go to the page they wanted
       }

   `values: unknown` means "trust nothing": anyone can call this without using our form.
   `"replace"` swaps the login page out of the history, so Back does not return to it.
3. **Supabase** hashes the typed password, compares, and returns two tokens.
4. **Cookies**: `createSessionClient` saves the tokens as HttpOnly cookies.
5. **Every later request** carries them. The database reads the id inside as `auth.uid()`.

### 1. Server actions
- Real life: a shop counter. You hand over a slip; the work happens behind the counter.
- Technical: a function marked `"use server"`. It runs only on the server; the browser calls it with a POST request.
- In our project: `actions.ts`. Because it is a public door, every action validates its input, and the ones
  that change private data call `requireUser()` first.

### 2. Validation twice, rules once
- Real life: you check your own exam form, and the office checks it again.
- Technical: client-side validation gives quick feedback; server-side validation is the real protection.
- In our project: `schemas.ts` is used by both. `zod-resolver.ts` (about 15 lines) passes Zod's messages to
  React Hook Form, so no extra package was needed:

       errors[String(issue.path[0])] ??= { type: "zod", message: issue.message };

  `issue.path[0]` is the field's name. `??=` means "set only if empty", so each field shows its first problem.

### 3. Who is asking (`queries.ts`)
- Real life: checking the hologram on an ID card, not just reading the name on it.
- Technical: a JWT has a signature. `getClaims()` verifies it; a hand-edited token fails.
- In our project: `getUser()` returns `{ id, email }` or `null`. `requireUser("/account")` redirects a stranger to
  `/login?next=%2Faccount` (`%2F` is how `/` is written inside an address). `getAccount()` accepts no id,
  so nobody can ask for someone else's details.

### 4. Renewing the token (`src/proxy.ts`)
- Real life: a visitor pass that the front desk reissues before it runs out.
- Technical: a proxy runs before the page is built. It can still set cookies; a page being drawn cannot.
- In our project: `getClaims()` renews an expiring token and `setAll` writes the new cookies twice: onto the
  request (so this page sees them) and onto the response (so the browser keeps them).
  A browser test sets a token's expiry to the past and checks that a new one arrives.

### 5. The database trigger (`0005_new_user_profile.sql`)
- Real life: a school opens a student file at admission, without anyone remembering to.
- Technical: a trigger runs a function after an insert, in the same transaction (all or nothing).
- In our project:

       security definer          -- run with the owner's rights; the login service cannot write profiles itself
       set search_path = ''      -- every name must be written in full, so no look-alike table can be used
       insert into public.profiles (id, full_name) values (new.id, ...);   -- new = the row just added
       after insert on auth.users for each row execute function public.handle_new_user();

### 6. Static page, personal hole (`account-link.tsx`)
- Real life: a printed newspaper with your name on a sticker.
- Technical: `<Suspense>` lets the shared part of a page be prebuilt while the personal part streams in.
- In our project: only the person icon waits. Product pages are still prebuilt.

### 7. Two traps found while building
- **Hidden pages stay alive.** Next.js keeps the last pages you left, including what you typed. A test found two
  "Your name" boxes: one on screen, one on the hidden sign-up page. The form clears itself when hidden:

       useLayoutEffect(() => () => { reset(); setResult(undefined); }, [reset]);

  The inner arrow is the "clean-up", which React runs when the page is hidden.
- **Reading the clock too early.** The tests passed but the server logged an error on `/account`: Supabase reads
  the clock to check expiry while Next.js was preparing the page ahead of a click. `await io()` in
  `server.ts` means "wait for a real request first". Lesson: passing tests are not enough, read the logs.

### 8. Two small safety details
- **Hydration** is the moment JavaScript takes over the server's HTML. Before it, a click would send the form the
  old browser way. `method="post"` keeps the password out of the address bar, and the button stays disabled until ready.
- **Open redirect**: `safeNextPath` only returns addresses inside our site. Tests try `//evil.example`,
  `/\evil.example` and others.

### Why this way, and one alternative
Tokens live only in HttpOnly cookies and all login work happens on our server. The alternative is to talk to
Supabase from the browser: less code, but page scripts could read the tokens.

### If someone asks you
- **Why check on the server if the form already checks?** The form can be skipped by calling the server directly.
- **What does logging out do?** It cancels this device's refresh token and deletes the cookies. Other devices stay
  logged in (`scope: "local"`). A copied access token would still work until it expires, at most an hour.

### Important terms
- Authentication: proving who you are. Authorisation: what you may do.
- Session: the time the site remembers you. Cookie: small text the browser sends back with each request.
- JWT: signed text saying who you are and until when. Refresh token: used only to get a new JWT.
- HttpOnly: page scripts cannot read the cookie.
- Route handler: code answering one address without drawing a page (`app/auth/confirm/route.ts`).
- Redirect: "go to this other address". Enumeration: finding out which emails have accounts.

### Settings changed on the live project
Email confirmation off, minimum password 8, reset links may return to `http://localhost:3000`.
Before launch: add an email service (SMTP), then turn confirmation back on.
