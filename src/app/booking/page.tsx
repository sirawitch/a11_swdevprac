import BookingForm from "@/components/BookingForm"; // 🚀 นำเข้า BookingForm

export default async function BookingPage() {
  // ... (ส่วน Profile Code เหมือนเดิม) ...

  return (
    <main className="w-[100%] flex flex-col items-center space-y-4">
      <div className="w-full max-w-3xl">
      </div>
      <BookingForm />
    </main>
  );
}
