import { app } from "./app";
const user = {
  gender: "female",
  name: {
    title: "Mrs",
    first: "Becky",
    last: "Allen",
  },
  location: {
    street: {
      number: 3213,
      name: "York Road",
    },
    city: "Westport",
    state: "Meath",
    country: "Ireland",
    postcode: 89329,
    coordinates: {
      latitude: "1.9122",
      longitude: "124.3145",
    },
    timezone: {
      offset: "+2:00",
      description: "Kaliningrad, South Africa",
    },
  },
  email: "becky.allen@example.com",
  login: {
    uuid: "20985ffa-ed57-4a9e-91f0-8aae0fd6140c",
    username: "beautifulleopard703",
    password: "zxczxc",
    salt: "3uCPM4Lf",
    md5: "3f4364181c0db4b925689c75a0d121d0",
    sha1: "58c07672d86e27de4211675ab4b952a281946c05",
    sha256:
      "47c9d1f4f480fdd760d772033676a5cf6f8729087131e9002ffe6f5178b13c5f",
  },
  dob: {
    date: "1980-03-15T12:38:59.328Z",
    age: 45,
  },
  registered: {
    date: "2020-01-16T00:05:07.034Z",
    age: 6,
  },
  phone: "071-841-2070",
  cell: "081-435-8139",
  id: {
    name: "PPS",
    value: "7627783T",
  },
  picture: {
    large: "https://randomuser.me/api/portraits/women/1.jpg",
    medium: "https://randomuser.me/api/portraits/med/women/1.jpg",
    thumbnail: "https://randomuser.me/api/portraits/thumb/women/1.jpg",
  },
  nat: "IE",
};

let isLoggedIn = false;
app.listen(3000, () => {
  console.log("runs");
});


app.get("/me", (req, res) => {
  if(!isLoggedIn) res.status(201).json("Not Logged-In")
  res.status(200).json(user);
});

app.patch('/update', (req, res) => {
  const data = req.body;
  user.name.first = data.first;
  // user.name.last = data.last;
  // user.email = data.email;
  // user.phone = data.phone;
  // user.cell = data.cell;
  
  res.status(200).json("Updated successfully");
})

app.post("/login", (req, res) => {
  isLoggedIn = true;
  res.status(200).json("Logged-In successfully");
})

app.patch("/logout", (req, res) => {
  isLoggedIn = false;
  res.status(200).json("Log out successfully");
})




