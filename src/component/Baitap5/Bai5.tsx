import React from "react";

export default function App() {
    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="relative w-80 h-40 bg-sky-200 rounded-lg shadow-md p-4">
                <p className="text-sky-700 font-medium">Relative parent</p>
                <div className="absolute bottom-2 left-2 bg-sky-500 text-white px-4 py-2 rounded-md shadow">
                    Absolute child
                </div>
            </div>
        </div>
    );
}
