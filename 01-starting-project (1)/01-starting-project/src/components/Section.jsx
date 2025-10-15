export default function Section({title, children, ...props}){ 
//here props is collecting all the props
//here we are using props to spread all the other props (...props below)
    return(
        <section {...props}> 
              <h2>{title}</h2>
              {children}     
        </section>
    )
}