import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { saveCustomerInformation } from "../checkoutSlice";
import { useNavigate } from "react-router-dom";

export default function ShippingForm() {
  const { customer, address } = useSelector((state) => state.checkout);
  const {
    register,
    watch,
    reset,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      name: customer.name,
      email: customer.email,
      phoneNumber: customer.phoneNumber,
      street: address.street,
      landmark: address.landmark,
      hasLandmark: !!address.landmark,
      city: address.city,
      state: address.state,
      zip: address.zip,
    },
  });

  const dispatch = useDispatch();
  const navigate = useNavigate()

  const hasLandmark = watch("hasLandmark");

  const onSubmitHandler = (data) => {
    const customer = {
      name: data.name,
      email: data.email,
      phoneNumber: data.phoneNumber,
    };

    const address = {
      street: data.street,
      landmark: data.landmark,
      city: data.city,
      state: data.state,
      zip: data.zip,
    };

    dispatch(
      saveCustomerInformation({
        customer,
        address,
      }),
    );

    navigate('ordersummary')
  };

  return (
    <form
      className="p-8 rounded-2xl shadow-lg w-full max-w-2xl space-y-6"
      onSubmit={handleSubmit(onSubmitHandler)}
    >
      <h2 className="text-2xl font-bold text-purple-400 mb-6">
        Shipping Information
      </h2>

      <div className="flex items-center gap-4">
        <label className="w-32 text-gray-300 font-medium">Full Name</label>
        <input
          type="text"
          className="flex-1 px-4 py-2 rounded-lg border border-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
          {...register("name", {
            required: "Name is required",
            minLength: {
              value: 3,
              message: "Name must be at least 3 characters",
            },
          })}
        />
        {errors.name && (
          <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
        )}
      </div>

      <div className="flex items-center gap-4">
        <label className="w-32 text-gray-300 font-medium">Email</label>
        <input
          type="email"
          className="flex-1 px-4 py-2 rounded-lg border border-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
              message: "Invalid email",
            },
          })}
        />
        {errors.email && (
          <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
        )}
      </div>

      <div className="flex items-center gap-4">
        <label className="w-32 text-gray-300 font-medium">Phone Number</label>
        <input
          type="text"
          className="flex-1 px-4 py-2 rounded-lg border border-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
          {...register("phoneNumber", {
            required: "Phone Number is required",
            pattern: {
              value: /^[0-9]{10}$/,
              message: "Phone number must be 10 digits",
            },
          })}
        />
        {errors.phoneNumber && (
          <p className="text-red-400 text-sm mt-1">
            {errors.phoneNumber.message}
          </p>
        )}
      </div>

      <div className="flex items-center gap-4">
        <label className="w-32 text-gray-300 font-medium">Street</label>
        <input
          type="text"
          className="flex-1 px-4 py-2 rounded-lg border border-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
          {...register("street", { required: true })}
        />
        {errors.street && <p>Street is required.</p>}
      </div>

      <div className="flex items-center gap-4">
        <input type="checkbox" {...register("hasLandmark")} />
        <label className="text-gray-300">Add Landmark</label>
      </div>

      {hasLandmark && (
        <div className="flex items-center gap-4">
          <label className="w-32 text-gray-300 font-medium">Land Mark</label>
          <input
            type="text"
            className="flex-1 px-4 py-2 rounded-lg border border-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
            {...register("landmark")}
          />
        </div>
      )}

      <div className="flex items-center gap-4">
        <label className="w-32 text-gray-300 font-medium">City</label>
        <input
          type="text"
          className="flex-1 px-4 py-2 rounded-lg border border-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
          {...register("city", { required: true })}
        />
        {errors.city && <p>city is required.</p>}
      </div>

      <div className="flex items-center gap-4">
        <label className="w-32 text-gray-300 font-medium">State</label>
        <input
          type="text"
          className="flex-1 px-4 py-2 rounded-lg border border-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
          {...register("state", { required: true })}
        />
        {errors.state && <p>State is required.</p>}
      </div>

      <div className="flex items-center gap-4">
        <label className="w-32 text-gray-300 font-medium">Zip</label>
        <input
          type="text"
          className="flex-1 px-4 py-2 rounded-lg border border-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
          {...register("zip", { required: true })}
        />
        {errors.zip && <p>Zip is required.</p>}
      </div>

      <button
        type="submit"
        disabled={!isValid}
        className={`w-full mt-6 text-white transition-all py-3 rounded-lg font-semibold ${
          isValid ? "bg-purple-600" : "bg-gray-600 cursor-not-allowed"
        }`}
      >
        Save & Continue
      </button>
    </form>
  );
}
