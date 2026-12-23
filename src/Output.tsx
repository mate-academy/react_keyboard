import { Component } from 'react';

type Props = {
  pressedKey: string | null;
};

export class Output extends Component<Props> {
  render() {
    const message = this.props.pressedKey
      ? `The last pressed key is [${this.props.pressedKey}]`
      : 'Nothing was pressed yet';

    return (
      <div className="App">
        <p className="App__message">{message}</p>
      </div>
    );
  }
}
