---
title: Phone Elevator
date: "2026-08-02"
description: an automated phone elevator that takes pictures for you
tags: ["project"]
thumbnail: ./hero.jpeg
tech: []
---

The Phone Elevator is an elevator to take your phone (and selfies) to new heights. Plug your phone in, drop it into the cab, and your phone raises from the first floor to the second, taking pictures on the way up to and back from the summit. Created as part of FidgetCamp 2026 with collaborators [Josh Zhong](https://joshjoshjosh.net/) and [Ryder Damen](https://ryderdamen.com/), this project served to provide selfies for all visitors to the single-day show. Below are gifs of the 9-photo sets taken on the Phone Elevator. 

![Visitors using the Phone Elevator](./visitors.jpeg)
![Friends gif](./mandi.gif)
![Fidget gif](./fc2.gif)
![Fidget Camp final images](./fc.gif)

{% details "Technical details" %}
The Phone Elevator is a timing belt linear actuator with custom 3d printed cab and wirelessly communicating microcontrollers. The cab's on-board microcontroller, powered by the phone itself, communicated via ESP-NOW to the motor controller below. After the elevator begins moving, the cab's controller then triggered the phone camera to take photos while moving up and down, taking a total of 9 photos. 

This whole idea was sparked by the realization that you could use a USB-C device to trigger the camera shutter on a mobile phone, by sending the same comms that the volume button on a pair of headphones does. The addition of the microcontroller being powered directly by your phone, rather than by a battery, also felt novel enough to explore. 

Challenges: 
- We couldn't support lightning cable phones because of security protocols over the connection.
- The timing belt needed careful counterweighting to handle the weight of varying phones. 
{% enddetails %}