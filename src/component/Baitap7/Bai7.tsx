import React from "react";

export default function App() {
    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="grid grid-cols-3 gap-6">
                {Array.from({ length: 9 }, (_, i) => (
                    <div
                        key={i}
                        className="bg-[rgb(217,70,239)] text-white font-bold text-center py-6 rounded-lg shadow-md"
                    >
                        0{i + 1}
                    </div>
                ))}
            </div>
        </div>
    );
}
