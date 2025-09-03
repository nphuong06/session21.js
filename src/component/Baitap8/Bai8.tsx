import React from "react";

const Box = ({ children }: { children: React.ReactNode }) => (
    <div className="bg-blue-500 text-white px-4 py-2 rounded-md shadow">
        {children}
    </div>
);

export default function App() {
    return (
        <div className="p-10 space-y-10">
            <div className="flex justify-start space-x-2 border p-4 rounded">
                <Box>01</Box>
                <Box>02</Box>
                <Box>03</Box>
            </div>

            <div className="flex justify-end space-x-2 border p-4 rounded">
                <Box>01</Box>
                <Box>02</Box>
                <Box>03</Box>
            </div>

            <div className="flex justify-center space-x-2 border p-4 rounded">
                <Box>01</Box>
                <Box>02</Box>
                <Box>03</Box>
            </div>

            <div className="flex justify-between border p-4 rounded">
                <Box>01</Box>
                <Box>02</Box>
                <Box>03</Box>
            </div>

            <div className="flex justify-around border p-4 rounded">
                <Box>01</Box>
                <Box>02</Box>
                <Box>03</Box>
            </div>

            <div className="flex justify-evenly border p-4 rounded">
                <Box>01</Box>
                <Box>02</Box>
                <Box>03</Box>
            </div>
        </div>
    );
}
