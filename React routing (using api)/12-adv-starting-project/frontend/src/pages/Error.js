import { useRouteError } from 'react-router-dom';
import PageContent from '../components/PageContent';
import MainNav from '../components/MainNavigation';

function ErrorPage(){
     const error = useRouteError(); 

     let title = 'An error occurred!';
     let message = 'Something went wrong!';

     if(error.status === 500){
          message = error.data.message;
     }

     if(error.status === 404){
          title = 'Not found!';
          message = 'Could not find Page or Resource!' 
     }

     return (
          <>
          <MainNav/>
          <PageContent title={title}>
               <p>{message}</p>
          </PageContent>
          </>
     )
}

export default ErrorPage;