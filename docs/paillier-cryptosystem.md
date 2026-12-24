# Paillier 암호

# 개요

**Paillier 암호(Paillier cryptosystem)** 는 두 소수의 곱 $n$ 을 공개하고, 평문 $m$ 을 $n^2$ 으로 나눈 나머지의 세계에서 $(1+n)^m$ 의 꼴로 감추는 공개키 암호다[^1]. 여러 병원이 환자 수를 서로에게 알리지 않고 그 합만 알고 싶다고 하자. 각 병원이 자기 수를 같은 공개키로 암호화해 보내면, 모으는 쪽은 암호문을 곱하기만 해서 합의 암호문을 얻고 비밀키를 가진 쪽만 합을 푼다. Paillier 암호는 암호문의 곱이 평문의 합의 암호문이 되는 덧셈 동형 암호로, [완전동형암호](homomorphic-encryption.md) 문서가 부분동형이라 부르는 암호 가운데 하나다. 그 근거는 $(1+n)^m\equiv 1+mn\pmod{n^2}$ 이라는 이항정리 한 줄이다.

# 직관

$n^2$ 으로 나눈 나머지에서 $1+n$ 의 거듭제곱을 본다. 이항정리로 전개하면 $n^2$ 이상의 항이 모두 $0$ 이 되어 $(1+n)^m\equiv 1+mn$ 이다. 그래서 $(1+n)^m$ 에서 $1$ 을 빼고 $n$ 으로 나누면 $m$ 을 $n$ 으로 나눈 나머지가 나온다. 또 다음 등식으로 곱이 지수의 합을 준다.

$$
(1+n)^{m\_1}(1+n)^{m\_2}=(1+n)^{m\_1+m\_2}
$$

이대로는 누구나 $m$ 을 꺼낼 수 있다. 그래서 무작위 수 $r$ 을 골라 $r^n$ 을 곱해 가린다. 가린 것을 벗기려면 $r^n$ 을 $1$ 로 만드는 지수를 알아야 하고, 그 지수는 $n$ 의 소인수분해를 알아야 구해진다. $r^n$ 끼리의 곱도 $(r\_1r\_2)^n$ 이라 같은 꼴이 유지되므로 곱이 합을 주는 성질이 남는다.

# 정의

## 열쇠 만들기

길이가 같은 두 소수 $p$, $q$ 를 고르고 $n=pq$, $\lambda=\mathrm{lcm}(p-1,q-1)$ 로 둔다. 길이가 같으면 $\gcd(n,(p-1)(q-1))=1$ 이므로 $\lambda$ 는 법 $n$ 에서 역원 $\mu=\lambda^{-1}\bmod n$ 을 갖는다. 공개키는 $n$ 과 $g=n+1$, 비밀키는 $\lambda$ 와 $\mu$ 다[^1].

예. $p=5$, $q=7$ 이면 $n=35$, $n^2=1225$, $g=36$, $\lambda=\mathrm{lcm}(4,6)=12$ 이고, $12\cdot 3=36\equiv 1\pmod{35}$ 이라 $\mu=3$ 이다.

## 암호화와 복호화

$0\le m\lt n$ 인 평문 $m$ 마다 $\gcd(r,n)=1$ 인 무작위 $r$ 을 골라 다음을 암호문으로 보낸다.

$$
c=g^m r^n\bmod n^2
$$

복호화는 $L(x)=(x-1)/n$ 으로 두고 다음을 계산한다[^1].

$$
m=L\bigl(c^\lambda\bmod n^2\bigr)\cdot\mu\bmod n
$$

예. 앞의 열쇠로 $m=4$, $r=2$ 이면 $c=36^4\cdot 2^{35}\bmod 1225=88$ 이다. 복호화하면 $88^{12}\bmod 1225=456=1+13\cdot 35$ 이라 $L=13$ 이고, $13\cdot 3=39\equiv 4\pmod{35}$ 로 평문이 돌아온다.

# 성질

## 복호화가 되는 까닭

$\lambda$ 는 [Carmichael 함수](carmichael-function.md) 값 $\lambda(n)$ 이다. 법 $n^2$ 의 가역원 군에서 모든 원소의 지수는 $\mathrm{lcm}(p(p-1),q(q-1))$ 을 나누고, 이 수는 $n\lambda$ 를 나누므로 $r^{n\lambda}\equiv 1\pmod{n^2}$ 이다. 그러므로 다음이 성립한다.

$$
c^\lambda=(1+n)^{m\lambda}r^{n\lambda}\equiv 1+m\lambda n\pmod{n^2}
$$

$L$ 은 이 값에서 $m\lambda\bmod n$ 을 꺼내고, $\mu$ 를 곱하면 $m$ 이다[^1]. 예에서 $36^4\bmod 1225=141=1+4\cdot 35$ 이고, $2^{35\cdot 12}\bmod 1225=1$ 이다.

## 덧셈 동형

두 암호문 $c\_1=g^{m\_1}r\_1^n$, $c\_2=g^{m\_2}r\_2^n$ 의 곱은 다음과 같다.

$$
c\_1c\_2\equiv g^{m\_1+m\_2}(r\_1r\_2)^n\pmod{n^2}
$$

이것은 $m\_1+m\_2\bmod n$ 의 암호문이다. 같은 식으로 $c^k$ 는 $km$ 의 암호문이다[^1]. 예에서 $m=9$, $r=3$ 의 암호문은 $712$ 이고, $88\cdot 712\bmod 1225$ 를 복호화하면 $13$, $88^5\bmod 1225$ 를 복호화하면 $20$ 이 나온다.

두 암호문에서 평문의 곱의 암호문을 비밀키 없이 만드는 방법은 알려져 있지 않다[^1]. 그래서 Paillier 암호는 덧셈만 하는 부분 동형 암호다.

## 안전성

안전성은 결정 합성수 잉여 가정(decisional composite residuosity assumption, DCRA)에 기댄다. 법 $n^2$ 의 가역원 $z$ 가 주어졌을 때, $z$ 가 어떤 수의 $n$ 제곱과 합동인지를 다항시간에 가를 수 없다는 가정이다. 이 가정 아래 Paillier 암호는 선택 평문 공격에 대해 구별 불가능(IND-CPA, indistinguishability under chosen-plaintext attack)하다[^1]. 같은 평문도 $r$ 마다 다른 암호문이 되는 것이 이 성질에 필요하다. 반대로 곱하기만으로 암호문을 바꿀 수 있으므로, 선택 암호문 공격에 대한 안전성은 갖지 못한다.

# 활용

- 비밀 합산. 개요의 병원 예처럼 여러 사람의 값을 암호문 그대로 곱해 합의 암호문을 얻는다. 전자 투표의 집계가 이 꼴이다.
- 암호화된 일차식. 평문 $x\_1,\dots,x\_k$ 의 암호문과 공개된 계수 $a\_1,\dots,a\_k$ 로 $\prod c\_i^{a\_i}$ 를 계산하면 $\sum a\_ix\_i$ 의 암호문이 된다. 상대의 자료를 보지 않고 내적을 구하는 계산에 쓴다.

[^1]: Wikipedia, "Paillier cryptosystem", https://en.wikipedia.org/wiki/Paillier_cryptosystem

# 연관 문서

## 선수지식

- [RSA 암호](rsa-cryptosystem.md)
- [Carmichael 함수](carmichael-function.md)

## 더 알아보기

아직 연결한 문서가 없다.

#cryptography #number_theory
