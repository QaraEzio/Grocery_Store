import React from "react";
import { MailIcon } from "lucide-react";
export const Newsletter = () => {
  return (
    <section className="bg-white py-18 px-4 sm:px-6 lg:px-8 rounded-3xl mx-auto shadow-xs mt-32 mb-20">
      <div className="max-w-2xl mx-auto text-center">
        <div className="size-16 bg-white rounded-xl flex-center mx-auto mb-6 shadow">
          <MailIcon className="size-8 text-app-green" />
        </div>
        <h2 className="text-3xl font-semibold text-app-green mb-4 ">Subscribe To our NewsLetter</h2>
        <p className="text-app-text-light mb-8 text-base">Get weekly updates on fresh produce, seasonal offer , and exclusive disconunts right to your inbox.</p>
        <form onSubmit={(e)=>e.preventDefault()} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input type="email" className="flex-1 border border-app-border rounded-lg py-2 px-4" placeholder="Enter your email" />
            <button type="submit" className="bg-app-green text-white rounded-lg py-2 px-4">
                Subscribe
            </button>
        </form>
      </div>
    </section>
  );
};
