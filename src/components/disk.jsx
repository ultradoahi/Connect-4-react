import { useState } from "react";

function Disk({color}){
    return (
        <div className="game-disk" style={{background:color}}></div>
    )
}

export default Disk;