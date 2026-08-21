import React, {Component} from 'react';
import Panel from 'react-bootstrap/lib/Panel'
import Button from 'react-bootstrap/lib/Button'
import ProductDetails from './ProductDetails'
import axios from 'axios'

export default class Products extends Component {

  constructor(props) {
    super(props)
    this.state = {
      selectedProduct: 1
    }
  }

  // Function which is called the first time the component loads
  componentDidMount() {
    this.getProductData();
  }

  // Function to get the Product Data from JSON
  getProductData() {
    axios.get('assets/samplejson/productlist.json').then(response => {
      this.setState({productList: response.data})
    })
  };

  render() {
    if (!this.state.productList)
      return (<p>Loading data</p>)

    return (
      <div className="addmargin">

        <div className="col-md-3">

          {
            this.state.productList.map(product =>
              <Panel
                bsStyle="success"
                key={product.id}
                className="centeralign"
              >

                <Panel.Heading>
                  <Panel.Title componentClass="h3">
                    {product.name}
                  </Panel.Title>
                </Panel.Heading>

                <Panel.Body>

                  <p>{product.category}</p>

                  <p>Rp {product.price}</p>

                  <Button
                    bsStyle="success"
                    onClick={() =>
                      this.setState({
                        selectedProduct: product.id
                      })
                    }
                  >
                    Lihat Detail
                  </Button>

                </Panel.Body>

              </Panel>
            )
          }

        </div>

        <div className="col-md-6">
          <ProductDetails val={this.state.selectedProduct}/>
        </div>

      </div>
    )
  }

}