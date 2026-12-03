; K2 MarvPlotter - PEN OUT ONLY - initial preparation, not a drawing.
; Home XY, then Z using stock routines, which may clean/probe/heat.
; Cool below 40 C, then fit at X239 Y25 Z20; Y25 is 19 mm back from former Y6.
; This revised fitting position and 1.4 mm lift are statically checked, not physically tested here.
; Wait for completion and a full stop before inserting the pen. Do not run with a pen fitted.
G21
G90
G28 X Y
M400
G28 Z
M400
TURN_OFF_HEATERS
TEMPERATURE_WAIT SENSOR=extruder MAXIMUM=40
TEMPERATURE_WAIT SENSOR=heater_bed MAXIMUM=40
G90
G1 Z21.4 F180
G1 X239 Y25 F600
G1 Z20 F180
M400
GET_POSITION
