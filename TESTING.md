# KitabGhar Test Cases (Experiment 7/10)
Run backend + frontend first (see README). Use admin/admin123 and customer/customer123.
| ID | Test | Steps | Expected |
|----|------|-------|----------|
| T1 | Registration | /register, fill valid data | "Registered" then login works |
| T2 | Duplicate username | Register `admin` | "Username already taken" |
| T3 | Wrong password | Login admin / wrong | "Invalid credentials" |
| T4 | Empty login | Click Login with blank fields | "Fields cannot be empty" |
| T5 | Admin login | admin/admin123 | Admin dashboard opens |
| T6 | Unauthorized access | Login as customer, open /admin | Redirected to login; API returns "Access Denied" |
| T7 | Add book | Admin > Add Books, fill form, upload image+PDF | "Book added"; appears in All Books and Catalog |
| T8 | Edit book | All Books > Edit, change price | Price updated |
| T9 | Delete book | All Books > Delete > OK | Book removed (or archive message if it has orders) |
| T10 | Search | Catalog, type "Java" then "RandomBook" | Matching books / "No results found" |
| T11 | Create order | Customer > book details > Buy | Success receipt; order in My Orders and Admin Orders |
| T12 | Update status | Admin Orders > Show > choose status | Status changes; customer gets notification |
| T13 | Reading access | Customer opens /read/<unbought id> | "Buy this book to read it" |
| T14 | Reading | Buy book with PDF, Library > Read, Next, Bookmark | Page changes, progress and bookmark saved |
| T15 | Reviews | Submit review, then hide it in Admin > Reviews | Review disappears from details page |

## Result of API test run (MariaDB 10.x + Node 22)
T1, T2, T3, T4, T5, T6, T7, T8, T9, T10, T11, T12, T13, T14 and the review/recommendation APIs all passed against a real database. The React app compiles (`vite build`) but the screens were not clicked through in a browser.
