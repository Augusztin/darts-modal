import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

export const EgyDartsos =()=> {
  const params = useParams();
  const id = params.dartsId;
  const [dartsos, setDartsos] = useState([]);
  const [tolt, setTolt] = useState(false);
  const [hiba, setHiba] = useState(null);

  useEffect(()=>{
    setTolt(true);
    axios
    .get(`https://darts.sulla.hu/darts/${id}`)
    .then((res) => setDartsos(res.data))
    .catch((error) => {
        setHiba(error);
        console.error("Hiba: ", hiba)})
    .finally(()=> setTolt(false));
    },[id]);
return(
     <div className="p-5 m-auto text-center content bg-ivory">
    {tolt ? 
    <div className="spinner-border text-warning"></div> : 
    <div>
        <h2>Darts versenyző adatai</h2>
            <div className="card p-3">
                <h5 className="card-title">Darts versenyző neve: { dartsos.name }</h5>
                <p className="lead">Születési éve: { dartsos.birth_date }</p>
                <p className="lead">Nyert világbajnokságai: { dartsos.world_ch_won }</p>
            <div className="card-body">
                <Link to={ dartsos.profile_url } target="_blank">
                Profil link</Link><br />
                <Link to={ "/"}>
                <img alt={ dartsos.name } 
                className="img-fluid"
                style={{ maxHeight: 200 }}
                src={ dartsos.image_url || "https://placehold.co/400x800" } /></Link> 
                <br />
                <Link to={ "/" }>
                <i className="bi bi-arrow-return-left fs-2"></i></Link> &nbsp;&nbsp;
                <Link to={"/mod-darts/" + dartsos.id}>
                <i className="bi bi-pencil fs-2"></i></Link> &nbsp;&nbsp;
                <Link to={"/del-darts/" + dartsos.id}>
                <i className="bi bi-trash3 fs-2"></i></Link>
            </div>
            </div>
    </div>
    }
    </div>
);
}