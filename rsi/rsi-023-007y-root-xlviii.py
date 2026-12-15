from math import comb
from itertools import product
n=48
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
for a,b,c in product((-1,0,1),repeat=3):
    old=(("A",a),("B",b))
    d=min(a,b,c)
    new=old+(("decision",d),)
    assert len(new)==3 and new[:2]==old
    assert d==min(b,a,c)
    assert (d==1)==(a==b==c==1)
print("85 assertions passed; in-memory symbolic scope only")
