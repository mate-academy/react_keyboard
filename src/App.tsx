import React from 'react';

type State = {
  keyup: string;
};

type KeyupHandle = (event: KeyboardEvent) => void;
export class App extends React.Component<{}, State> {
  state: Readonly<State> = {
    keyup: '',
  }

  keyupHandle: KeyupHandle = (event) => {
    this.setState({ keyup: event.key });
  }

  componentDidMount(): void {
    document.addEventListener('keyup', this.keyupHandle);
  }

  componentWillUnmount(): void {
    document.removeEventListener('keyup', this.keyupHandle);
  }
  
  render() {
    const { keyup } = this.state;

    return ( 
      <div className="App">
        {keyup === '' 
          ? <p className="App__message">Nothing was pressed yet</p> 
          : <p className="App__message">{`The last pressed key is [${keyup}]`}</p>
        }
      </div>
    )
  }
};