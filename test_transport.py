import sys
import os
sys.path.append(os.path.join(os.getcwd(), 'backend'))

import database as models
from main import create_transport, TransportCreate

db = models.SessionLocal()
try:
    item = TransportCreate(route_name='R1', bus_no='12', driver_name='Bob', driver_id='11AB123', timings='9AM', stops='A,B', photo='')
    res = create_transport(item, db)
    print("Success:", res)
except Exception as e:
    import traceback
    traceback.print_exc()
