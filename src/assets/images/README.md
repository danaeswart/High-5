# Images

Place static image assets for the dashboard here (e.g. the alien character
artwork shown in the Mission Status panel).

**Alien avatar:** save the file as `alien-broker.png` (or `.jpg`/`.webp`) in
this folder, then wire it up in
[MissionStatusPanel.jsx](../../components/dashboard/MissionStatusPanel/MissionStatusPanel.jsx):

```jsx
import alienBroker from "../../../assets/images/alien-broker.png";
// ...
<AlienAvatar imageSrc={alienBroker} altText="The Broker" />
```

Until an image is added, `AlienAvatar` renders a labeled placeholder box so
the layout stays intact.
