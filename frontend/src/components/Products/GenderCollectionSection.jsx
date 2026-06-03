import React from "react";
import { Link } from "react-router-dom";
const GenderCollectionSection = () => {
  return (
    <section className="py-16 px-4 lg:px-0">
      <div className="container mx-auto flex flex-col md:flex-row gap-8">
        {/*women */}
        <div className="relative flex-1">
          <img
            src="https://plus.unsplash.com/premium_photo-1668896122605-debd3fed81a4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="women"
            className="w-full h-175 object-cover"
          />
          <div className="absolute bottom-8 left-8 bg-[rgba(255,255,255,0.9)] p-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Women's Collection
            </h2>
            <Link
              to="/collections/all?gender=Women"
              className="text-gray-900 underline"
            >
              Shop Now
            </Link>
          </div>
        </div>
        {/*men */}
        <div className="relative flex-1">
          <img
            src="https://plus.unsplash.com/premium_photo-1727976369426-fdab72b08ca4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="men"
            className="w-full h-175 object-cover"
          />
          <div className="absolute bottom-8 left-8 bg-[rgba(255,255,255,0.9)] p-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Men's Collection
            </h2>
            <Link
              to="/collections/all?gender=men"
              className="text-gray-900 underline"
            >
              Shop Now
            </Link>
          </div>
        </div>
        {/* kids */}
        <div className="relative flex-1">
          <img
            src="https://images.unsplash.com/photo-1554342321-0776d282ceac?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="kid"
            className="w-full h-175 object-cover"
          />
          <div className="absolute bottom-8 left-8 bg-[rgba(255,255,255,0.9)] p-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Kid's Collection
            </h2>
            <Link
              to="/collections/all?gender=kids"
              className="text-gray-900 underline"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GenderCollectionSection;
