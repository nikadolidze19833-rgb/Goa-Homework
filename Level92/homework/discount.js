// Node.js არის JavaScript-ის გარემო (Runtime Environment),
// რომელიც საშუალებას გვაძლევს JavaScript კოდი გავუშვათ
// ბრაუზერის გარეთ, მაგალითად კომპიუტერში ან სერვერზე.




// npm (Node Package Manager) არის პაკეტების მმართველი სისტემა.
// npm init -y ბრძანება ავტომატურად ქმნის package.json ფაილს.
// ეს ფაილი ინახავს პროექტის შესახებ ინფორმაციას.
// -y ნიშნავს, რომ ყველა საწყის კითხვაზე ავტომატურად
// ვეთანხმებით ნაგულისხმევ მნიშვნელობებს.




// CommonJS და ES Modules არის JavaScript-ში
// მოდულების შემოტანისა და გატანის ორი სისტემა.

// CommonJS:
// ვიყენებთ require()-ს მოდულის შემოსატანად.
// ვიყენებთ module.exports-ს მოდულის გასატანად.

// მაგალითი:
// const user = require("./user");
// module.exports = user;


// ES Modules:
// ვიყენებთ import-ს მოდულის შემოსატანად.
// ვიყენებთ export-ს მოდულის გასატანად.

// მაგალითი:
// import user from "./user.js";
// export default user;









function applyDiscount(price) {
    return price - (price * 20 / 100);
}
module.exports = applyDiscount;