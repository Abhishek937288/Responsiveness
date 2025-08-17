import React from "react";

const Hero = () => {
  return (
    <main className="height-hero ">
      <div
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: `
        radial-gradient(125% 125% at 50% 90%, #ffffff 40%, #f59e0b 100%)
      `,
          backgroundSize: "100% 100%",
        }}
      />
      <section className="container flex flex-col gap-4 items-center  justify-center h-full">
        <h1 className="text-center text-4xl opacity-80">
          Lorem ipsum dolor sit amet, consectetur{" "}
        </h1>
        <p className="text-center">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel animi
          autem officia quaerat doloribus officiis ad fuga ducimus, totam unde
          molestias blanditiis? Qui voluptates neque libero pariatur unde
          recusandae tenetur?{" "}
        </p>
        <div className="flex gap-5 max-sm:flex-col">
          <button className="bg-black text-white py-2 px-8 rounded-full">Add</button>
          <button className="bg-blue-500 rounded-full py-2 px-8 text-white">Delete</button>
        </div>
      </section>
    </main>
  );
};

export default Hero;
