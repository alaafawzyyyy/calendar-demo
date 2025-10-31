import { Temporal } from "@js-temporal/polyfill";

type NotesProps = {
  date: Temporal.PlainDate;
  onClose: () => void;
};

function Notes({ date, onClose }: NotesProps) {
  return (
    <div className="fixed inset-0 bg-red-900 bg-opacity-90 flex items-center justify-center">
      <div className="bg-white text-black p-4 rounded-xl w-[50%] h-[50%]">
        <h2>Notes for {date.toString()}</h2>
        <textarea
          placeholder="Enter your tasks"
          className="border p-2 w-full mt-2 h-[70%] "
        />
        <div className="flex justify-between">
          <button
            className="mt-2 bg-gray-800 text-white px-4 py-2 rounded"
            onClick={onClose}
          >
            Close
          </button>
          <button
            className="mt-2 bg-green-800 text-white px-4 py-2 rounded"
            onClick={onClose}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
export default Notes;
