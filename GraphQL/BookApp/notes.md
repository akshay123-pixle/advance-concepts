
 What is Bandwidth?
Bandwidth is the amount of data transferred between client and server — typically measured in kilobytes (KB) or megabytes (MB).

In APIs, bandwidth means: how much data is being sent over the network.

More data = more bandwidth used = slower apps, higher mobile data usage, and more server load.

---

## ✅ 1. `useQuery` — Automatic Execution

```js
const { loading, error, data } = useQuery(GET_BOOKS);
```

### 🔁 What happens:

* **`loading`** is `true` initially, because the query runs **automatically** when the component mounts.
* Once data is fetched (or fails), it becomes `false`.
* **`error`** holds the error if something goes wrong (e.g., network issue, server returns an error).
* **`data`** holds the result if the query is successful.

✅ You can always rely on:

```js
if (loading) return <p>Loading...</p>;
if (error) return <p>Error: {error.message}</p>;
```

---

## ✅ 2. `useLazyQuery` — Manual Execution

```js
const [getBookById, { data, loading, error }] = useLazyQuery(GET_BOOK_BY_ID);
```

### 🔁 What happens:

* The query **does not run automatically**. Nothing happens at first.
* When you call `getBookById({ variables: { id: "1" } })`:

  * **`loading`** becomes `true` during the request.
  * **`error`** is set if the query fails.
  * **`data`** is set if it succeeds.



## ✅ Example: Behavior Comparison

### Example 1: `useQuery`

```js
const { loading, error, data } = useQuery(GET_BOOKS);

console.log(loading); // true (initially)
console.log(data);    // undefined (initially)
```

### Example 2: `useLazyQuery`

```js
const [getBook, { data, loading, error }] = useLazyQuery(GET_BOOK_BY_ID);

console.log(loading); // false initially, because query hasn't run
getBook({ variables: { id: "1" } }); // triggers query
```

---

## 🔄 Final Tip

Both hooks **track loading, error, and data** automatically, but only:

* `useQuery` starts right away
* `useLazyQuery` needs to be **manually called**, and then `loading`/`error` will activate

---
