import "/src/css/footer.css";

function Copyright() {
    const year = new Date().getFullYear();
    return <p className="footer">Copyright © {year}</p>
}

export default Copyright;