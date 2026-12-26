import React from 'react';

type State = {
  message: string;
  key: string;
};
export class App extends React.Component<State> {
  state = {
    message: 'Nothing was pressed yet',
    key: '',
  };

  handleKey = (event: KeyboardEvent) => {
    this.setState({ message: `The last pressed key is [${event.key}]` });
  };

  componentDidMount() {
    document.addEventListener('keyup', this.handleKey);
  }

  componentWillUnmount() {
    document.removeEventListener('keyup', this.handleKey);
  }

  render() {
    return (
      <div className="App">
        <p className="App__message"> {this.state.message} </p>
      </div>
    );
  }
}
