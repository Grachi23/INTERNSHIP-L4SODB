const users = [
  { email: "john@example.com", password: "john13" },
  { email: "amanda@example.com", password: "amanda123" },
  { email: "christa@example.com", password: "christa123" },
  { email: "ikuzwe@example.com", password: "ikuzwe123" },
  { email: "grachi@example.com", password: "grachi123" }
];

function loginUser(email, password) {
  for (let user of users) {
    if (user.email === email && user.password === password) {
      console.log("successful login");
      return;
    }
  }

  console.log("failed login");
}

// Test
loginUser("john@example.com", "john123");