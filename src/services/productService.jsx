// export const fetchProducts = async (numberProducts) => {
//     try {
      
//       const request = await fetch(`https://mock.shop/api?query=%7B%20products(first%3A%20${numberProducts})%20%7B%20edges%20%7B%20node%20%7B%20id%20title%20description%20featuredImage%20%7B%20id%20url%20%7D%20variants(first%3A%203)%20%7B%20edges%20%7B%20node%20%7B%20price%20%7B%20amount%20currencyCode%20%7D%20%7D%20%7D%20%7D%20%7D%20%7D%20%7D%7D`)
//       if (!request.ok) {
//         throw new Error('La requête de récupération des produits a échoué');
//       }

//       const data = await request.json();
//       const productsExtract = data.data.products.edges.map((edge) => edge.node);
//       return productsExtract;
     
//     }catch (error) {
//         console.error('Fetch error product:', error);
//         throw error;
//       } 
//   };

//  export const fetchProduct = async (id) =>{

//     try {
//       const request = await fetch(`https://mock.shop/api?query={product(id:%20%22${id}%22){id%20title%20description%20featuredImage%20{id%20url}%20variants(first:%203){edges%20{cursor%20node%20{id%20title%20image%20{url}%20price%20{amount%20currencyCode}}}}}}`)
//       if (!request.ok){
//           throw new Error('La requête de récupération du produit a échoué');
//       }
//       const data = await request.json();
//       return data.data.product;  
 
//     }catch (error) {
//       console.error('Fetch error product:', error);
//       throw error;
//     }
// }


const API_URL = 'https://mock.shop/api';

// Fonction générique pour communiquer avec l'API GraphQL
const graphqlRequest = async (query, variables = {}) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query,
      variables,
    }),
  });

  if (!response.ok) {
    throw new Error(`Erreur HTTP : ${response.status}`);
  }

  const result = await response.json();

  // GraphQL peut retourner des erreurs même avec un statut HTTP 200
  if (result.errors?.length) {
    throw new Error(
      result.errors.map(error => error.message).join(', ')
    );
  }

  return result.data;
};

// Récupérer plusieurs produits
export const fetchProducts = async (numberProducts) => {
  try {
    const query = `
      query GetProducts($first: Int!) {
        products(first: $first) {
          edges {
            node {
              id
              title
              description
              featuredImage {
                id
                url
              }
              variants(first: 3) {
                edges {
                  node {
                    price {
                      amount
                      currencyCode
                    }
                  }
                }
              }
            }
          }
        }
      }
    `;

    const data = await graphqlRequest(query, {
      first: numberProducts,
    });

    return data.products.edges.map(edge => edge.node);

  } catch (error) {
    console.error('Fetch error products:', error);
    throw error;
  }
};

// Récupérer un produit par son ID
export const fetchProduct = async (id) => {
  try {
    const query = `
      query GetProduct($id: ID!) {
        product(id: $id) {
          id
          title
          description
          featuredImage {
            id
            url
          }
          variants(first: 3) {
            edges {
              cursor
              node {
                id
                title
                image {
                  url
                }
                price {
                  amount
                  currencyCode
                }
              }
            }
          }
        }
      }
    `;

    const data = await graphqlRequest(query, { id });

    return data.product;

  } catch (error) {
    console.error('Fetch error product:', error);
    throw error;
  }
};




