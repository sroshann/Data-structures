import { Graph } from 'roshan-graph-weighted'
const distances = new Map< string, number >()
const SOURCE = 'S'

const graphInstance = new Graph< string >()
const graph = graphInstance.graph
graphInstance.addToGraph( 'S', 'A', 4 )
graphInstance.addToGraph( 'S', 'B', 5, true )
graphInstance.addToGraph( 'A', 'D', 7 )
graphInstance.addToGraph( 'A', 'C', 6 )
graphInstance.addToGraph( 'B', 'A', -3 )
graphInstance.addToGraph( 'B', 'C', 4, true )
graphInstance.addToGraph( 'C', 'D', -2 )

// Setting initial distances
const initialDistance = () => {

    for( const key of graph.keys() ) {

        if( key === SOURCE ) distances.set( key, 0 )
        else distances.set( key, Infinity )

    }

}

// Relaxation process
const relax = (): boolean => {

    let update = false
    graph.forEach( ( edges, vertex ) => {

        edges.forEach( ( weight, edge ) => {

            const newDistance = distances.get( vertex )! + weight
            if( newDistance < distances.get( edge )! ) {

                distances.set( edge, newDistance )
                update = true

            }

        } )

    } )

    return update

}

// Bellman Ford
const bellmanFord = (): boolean => {

    for( let i = 1; i < graph.size; i++ ) {

        // If there is no chagne in distances stop immediately
        if( !relax() ) return true

    }

    // There will be a negative edge cycle
    return !relax()

}

initialDistance()
const result = bellmanFord()
if( result ) console.log( distances )
else console.log('There is a negative edge cycle')