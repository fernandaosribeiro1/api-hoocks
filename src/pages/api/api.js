function fetchUsers() {
  return fetch('https://jsonplaceholder.typicode.com/users')
    .then((res) => {
      return res.json();
    });
}

export const usersPromise = fetchUsers();
