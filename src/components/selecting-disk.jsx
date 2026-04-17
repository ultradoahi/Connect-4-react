
function FakeDisk({current}){

    return (
        <div className="disk-fake" style={{backgroundImage:current == 1 ? "radial-gradient(circle,white 15px,yellow 35px)" : "radial-gradient(circle,white 15px,red 35px)",color:current == 1 ? "#ffee00" : "red"}}></div>
    )
}

export default FakeDisk;