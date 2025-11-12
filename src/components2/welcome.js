function Welcome(props){
  return(
    <div>
      <h1>react is working</h1>
      <p>props name:{props.username}</p>
      <p>props age:{props.age}</p>
      <p>props location:{props.location}</p>
      
      
    </div>
  );
}

export default Welcome;
