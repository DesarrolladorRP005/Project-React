// PromotionalBar.tsx - Shipping and points bar
const PromotionalBar = () => {
  return (
    <div className="flex justify-center items-center bg-white px-4 py-2.5">
      <div className="flex items-center text-sm pr-4 border-r border-[#ccc]">
        <img src="/assets/img/van.png" alt="" className="w-[35px] mr-2" />
        Free shipping on orders $50 or more. Restrictions apply.
      </div>
      <div className="flex items-center text-sm pl-4">
        <img src="/assets/img/coin.png" alt="" className="w-[35px] mr-2" />
        Redeem your My Nintendo Platinum Points for fun rewards
      </div>
    </div>
  );
};

export default PromotionalBar;
