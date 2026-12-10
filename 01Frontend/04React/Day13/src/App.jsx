

function App(){

    return(
        <>
        <h1 className="bg-red-950 text-gray-50 text-center">Hello Coder Army</h1>
        <div className="bg-blue-800 p-10 w-xs m-auto mt-4 font-sans text-gray-50 text-center">I am AUS</div>

        <div className="flex gap-4 justify-center mt-4">
            <div className="w-20 h-20 bg-amber-500 text-center">First</div>
            <div className="w-20 h-20 bg-red-500 text-center">Second</div>
            <div className="w-20 h-20 bg-orange-500 text-center">Third</div>
            <div className="w-20 h-20 bg-purple-500 text-center">Fourth</div>
        </div>

        <div className="grid grid-cols-4 gap-4 mt-10 bg-amber-200">
            <div className=" bg-red-200 border border-red-500">First</div>
            <div className=" bg-blue-200 border border-red-500">Second</div>
            <div className=" bg-green-200 border border-red-500">Third</div>
            <div className=" bg-orange-200 border border-red-500">Fourth</div>
            <div className=" bg-purple-200 border border-red-500">Fifth</div>
            <div className=" bg-yellow-200 border border-red-500">Sixth</div>
        </div>
        </>
    )

}

export default App;