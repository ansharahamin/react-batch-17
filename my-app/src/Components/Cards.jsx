import Flowerimg from '../assets/flower1.jpg'
import flower2 from '../assets/flower2.jpg'
function Cards(props) {
    return (
        <div class="row row-cols-1 row-cols-md-3 g-4">
  <div class="col">
    <div class="card">
      <img src={flower2} class="card-img-top" alt="..."/>
      <div class="card-body">
        <h5 class="card-title">{props.title}</h5>
        <p class="card-text">{props.desc}</p>
        <p class="card-text"><strong>Price:</strong> {props.price}</p>
      </div>
    </div>
  </div>
  <div class="col">
    <div class="card">
      <img src={flower2} class="card-img-top" alt="..."/>
      <div class="card-body">
        <h5 class="card-title">{props.title}</h5>
        <p class="card-text">{props.desc}</p>
        <p class="card-text"><strong>Price:</strong> {props.price}</p>
      </div>
    </div>
  </div>
  <div class="col">
    <div class="card">
      <img src={flower2} class="card-img-top" alt="..."/>
      <div class="card-body">
        <h5 class="card-title">{props.title}</h5>
        <p class="card-text">{props.desc}</p>
        <p class="card-text"><strong>Price:</strong> {props.price}</p>
      </div>
    </div>
  </div>
  <div class="col">
    <div class="card">
      <img src={flower2} class="card-img-top" alt="..."/>
      <div class="card-body">
        <h5 class="card-title">{props.title}</h5>
        <p class="card-text">{props.desc}</p>
        <p class="card-text"><strong>Price:</strong> {props.price}</p>
      </div>
    </div>
  </div>
  

</div>
    )
}
export default Cards