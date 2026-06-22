console.log("hello world");


function Car(brand, model, Cc, price) {
 this.brand = brand
 this.model = model
 this.Cc = Cc
 this.price = price
 
 this.showinfo = function () {
   console.log(this.brand, this.model ,this.Cc ,this.price);
 }
}

Car.prototype.showinfo = function() {
    console.log(this.brand,this.model,this.Cc,this.price);
}

let car1 = new Car("Toyota", "Grande", "1.8", 4000000)
let car2 = new Car("honda", "reborn", "1.3", 1000000 )

 car1.showinfo()
 car2.showinfo()

//  Has own property sirf apna apna check krta hai
 console.log(car1.hasOwnProperty("brand"));
 console.log(car1.hasOwnProperty("showinfo"));

 console.log(car1.constructor);
 
 console.log(car1.constructor === Car);

//  in prototype ko bhi check krletA HAI
 console.log("brand" in car1);
 console.log("showinfo" in car1);

 
 