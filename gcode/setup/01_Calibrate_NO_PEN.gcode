; Z20 REVISION: new pen fit required; bed 15 mm lower than former Z5 fit.
; Revised final heights statically checked; this Z20 sequence not physically tested yet.
; K2_MarvPlotter - INITIAL SETUP - PEN MUST BE REMOVED.
; Based on the verified Z5 pen-out homing sequence. Existing stock K2 homing routines.
; Home XY, then Z. Stock Z homing may clean/heat BEFORE pen installation.
; Turn off all heaters; wait for nozzle and bed below 40 C.
; Park at front-right X239 Y6, fitting height Z20, then FINISH (no pause).
; Do not fit pen until job complete, head stopped, nozzle and bed cool.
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
G1 Z21 F180
G1 X239 Y6 F600
G1 Z20 F180
M400
GET_POSITION
