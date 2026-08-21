import React, {Component} from 'react';
import Panel from 'react-bootstrap/lib/Panel'
import axios from 'axios'

// This Component is a child Component of Products Component
export default class ProductDetails extends Component {

  constructor(props) {
    super(props);
    this.state = {}
  }

  componentDidMount() {
    this.getProductDetails(this.props.val)
  }

  componentDidUpdate(prevProps) {

    if (this.props.val !== prevProps.val) {
      this.getProductDetails(this.props.val)
    }
  }

  getProductDetails(id) {
    axios.get('assets/samplejson/product' + id + '.json').then(response => {
      this.setState({productDetails: response})
    })
  };

  render() {
    if (!this.state.productDetails)
      return (<p>Loading Data</p>)

    return (
      <div className="productdetails">

        <Panel
          bsStyle="success"
          className="centeralign"
        >

          <Panel.Heading>
            <Panel.Title componentClass="h3">
              {this.state.productDetails.data.name}
            </Panel.Title>
          </Panel.Heading>

          <Panel.Body>

            <p>Nama : {this.state.productDetails.data.name}</p>

            <p>Kategori : {this.state.productDetails.data.category}</p>

            <p>Harga : Rp {this.state.productDetails.data.price}</p>

            <p>Stok : {this.state.productDetails.data.stock}</p>

            <p>Rasa : {this.state.productDetails.data.flavor}</p>

            <p>Berat : {this.state.productDetails.data.weight}</p>

            <p>Bahan : {this.state.productDetails.data.ingredients}</p>

            <p>Deskripsi : {this.state.productDetails.data.description}</p>

            <p>Informasi Tambahan : {this.state.productDetails.data.additionalInfo}</p>

          </Panel.Body>

        </Panel>

      </div>
    )
  }
}