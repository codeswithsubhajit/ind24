
import { statesMenu } from '../data/states';

const StatesNav = () => {
  return (
    <ul>
      {statesMenu.map(({ label, href }) => (
        <li key={label}>
          <a href={href}>{label}</a>
        </li>
      ))}
    </ul>
  );
};

export default StatesNav;