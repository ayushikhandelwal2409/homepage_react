import './Header.css'
function Header() {
    const name='shopify';
    function clickMe(){
        alert('clicked me');
    }
    return (
        <div class="container">
            <ul>
                <li>{name}</li>
                <li>home</li>
                <li>shop</li>
                <li>contact</li>
                <li>about</li>
                <li><button onClick={clickMe}>click</button></li>
            </ul>
        </div>
    )
}

export default Header;