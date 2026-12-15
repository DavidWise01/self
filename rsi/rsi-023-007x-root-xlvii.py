from math import comb
from itertools import product
n=47
counts=[3]
for i in range(1,n):
    b=[0]*(i+1)
    for k,v in enumerate(counts):
        b[k]+=v
        b[k+1]+=2*v
    counts=b
assert sum(counts)==3**n
assert counts==[3*comb(n-1,k)*2**k for k in range(n)]
assert (3**n-2**n)+(2**n-1)+1==3**n
for a,b,c in product((-1,0,1),repeat=3):
    q=min(a,b,c)
    assert q==min(b,a,c) and (q==1)==(a==b==c==1)
print("30 assertions passed; symbolic scope only")
