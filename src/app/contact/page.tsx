export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
      <form className="space-y-4">
        <input 
          type="text" 
          placeholder="iram lali" 
          className="w-full border p-2 rounded"
        />
        <input 
          type="email" 
          placeholder="iramlali727@gmail.come" 
          className="w-full border p-2 rounded"
        />
        <textarea 
          placeholder="Village life is a symbol of simplicity, peace, and natural beauty.
In villages, people live close to nature, breathing in the fresh air, enjoying green fields, and cherishing strong community bonds. Life here may be simple, but it is filled with love, traditions, and a sense of togetherness that cities often lack.”
" 
          className="w-full border p-2 rounded"
          rows={4}
        />
        <button 
          type="submit" 
          className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800"
        >
          Send
        </button>
      </form>
    </div>
  );
}
