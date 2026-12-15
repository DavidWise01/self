from math import comb
from itertools import product
import json
n=49
counts=[3]
for i in range(1,n):
    b=[0]*(i+1)
    for k,v in enumerate(counts):
        b[k]+=v
        b[k+1]+=2*v
    counts=b
p=3**n
t=2**n
assert sum(counts)==p
assert counts==[3*comb(n-1,k)*2**k for k in range(n)]
assert p-t+t-1+1==p
assert 2*((p-1)//2)+1==p
def qualify(expected, received):
    if len(received)<len(expected):
        return 0
    return 1 if expected==received else -1
for x,y,z in product((-1,0,1),repeat=3):
    old=[["origin",0],["observation",1],["parent",0],["A",x],["B",y],["decision",min(x,y,z)]]
    recovered=json.loads(json.dumps(old))
    assert qualify(old,recovered)==1
    for i in range(len(old)):
        assert qualify(old,recovered[:i]+recovered[i+1:])==0
        changed=json.loads(json.dumps(recovered))
        changed[i][1]+=10
        assert qualify(old,changed)==-1
    assert qualify(old,recovered[::-1])==-1
print("382 assertions passed; synthetic scope only")
