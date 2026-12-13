import React from 'react';

type State = {
  key: string;
}

export class App extends React.Component<{}, State> {
state: State = {
  key: `Nothing was pressed yet`,
};

  hundleFunction = (event: KeyboardEvent) => {
    return this.setState({key: `The last pressed key is [${event.key}]`});
  }

  componentDidMount() {
    document.addEventListener('keyup', this.hundleFunction)
    }

  componentWillUnmount(): void {
    document.removeEventListener('keyup', this.hundleFunction);
  }

  render() {

    return(
      <div className="App">
        <p className="App__message">{this.state.key}</p>
      </div>
    )
  }
}
