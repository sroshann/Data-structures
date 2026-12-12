// Graph with edge weights
const Star = new Map< string, Map< string, number > >()
// Min heap setup
interface Heap {

    parent: string,
    node: string,
    uptoDistance: number,
    fnValue: number

}
let minHeap : Heap[] = []
const visitedVertex: Set< string > = new Set()
const trackPath: Map< string, string > = new Map()
const heuristicValues = new Map< string, number >() // Storing heuristic values

const HEUSRISTIC: number[] = [ 5, 6, 4, 3, 3, 1, 0 ]
const START: string = 'A'
const END: string = 'G'

// Creating graph
const create = ( 
    
    vertex: string, edge: string, 
    weight: number, bidirection: boolean = false 

): void => {

    if( !Star.has( vertex ) ) Star.set( vertex, new Map() )
    if( !Star.has( edge ) ) Star.set( edge, new Map() )

    Star.get( vertex )?.set( edge, weight )
    if( bidirection ) Star.get( edge )?.set( vertex, weight )

}

// Setting heuristic values
const createHValues = (): void => {

    let i: number = 0
    for( const vertex of Star.keys() ) {

        heuristicValues.set( vertex, HEUSRISTIC[i] )
        i++

    }

}

const sortHeap = (): void => { minHeap.sort( ( a, b ) => a.fnValue - b.fnValue ) }

// Building proper path
const buildPath = (): void => {

    const path: string[] = []
    let current: string = END

    while( current != '-1' ) {

        path.push( current )
        current = trackPath.get( current )!

    }

    console.log( path.join(' -> ') )

}

// A* searching
const aStar = (): void => {

    minHeap.push({   

        parent: '-1',
        node: START,
        uptoDistance: 0,
        fnValue: 0

    })

    while( minHeap.length > 0 ) {

        const data: Heap | undefined = minHeap.shift()!
        visitedVertex.add( data?.node )
        trackPath.set( data.node, data.parent )

        if( data.node === END ) return buildPath()

        const edges = Star.get( data?.node )!
        edges.forEach( ( weight, edge ) => {

            if( !visitedVertex.has( edge ) ) {

                const distanceToEdge: number = data?.uptoDistance + weight
                const fn: number = distanceToEdge + heuristicValues.get( edge )!
                minHeap.push({ 
                    
                    parent: data?.node, 
                    node: edge, 
                    uptoDistance: distanceToEdge, 
                    fnValue: fn 
                
                })
                
            }
            
        } )
        
        sortHeap()

    }

    console.log('No path found')

}

create('A', 'B', 1)
create('A', 'C', 4)
create('B', 'D', 3)
create('C', 'E', 5)
create('D', 'F', 2)
create('F', 'G', 1)
create('B', 'C', 2)
create('D', 'G', 4)
create('E', 'G', 3)

createHValues()
aStar()