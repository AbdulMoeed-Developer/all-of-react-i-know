import { useRouteLoaderData, useParams } from "react-router-dom";
import EventForm from '../components/EventForm';

function EditEvent(){
    const data = useRouteLoaderData('event-detail');
    const params = useParams();

    return (
        <>
         <EventForm method="patch" event={data.event}/>
        </>
    )
}

export default EditEvent;