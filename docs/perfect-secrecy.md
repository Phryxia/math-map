# 완전 비밀성

# 개요

**완전 비밀성(perfect secrecy)** 은 암호문을 본 뒤에도 평문에 대한 확률이 보기 전과 똑같다는 암호화의 안전성 정의다. 동전을 던져 나온 비트를 한 비트짜리 메시지에 더해 보내면, 도청자가 받은 비트는 메시지가 $0$ 이든 $1$ 이든 반반의 확률로 $0$ 이나 $1$ 이다. 이 정의를 쓰면 도청자의 계산 능력과 상관없이 안전하다는 말이 무슨 뜻인지 정확히 적을 수 있고, 그 대가로 키가 메시지만큼 길어야 한다는 것을 증명할 수 있다. 키를 짧게 줄이려는 시도는 [유사난수 생성기](pseudorandom-generators.md)로 이어진다.

# 직관

한 비트 메시지 $m\in\lbrace 0,1\rbrace$ 을 보낸다. 두 사람은 미리 동전을 던져 키 $k\in\lbrace 0,1\rbrace$ 을 반반의 확률로 정해 나눠 가졌고, 보내는 사람은 $c=m\oplus k$ 를 보낸다. 여기서 $\oplus$ 는 비트의 배타적 논리합, 곧 $2$ 로 나눈 나머지의 덧셈이다.

도청자는 $c$ 만 본다. 메시지가 $0$ 이면 $c=k$ 이므로 $c=0$ 일 확률이 $1/2$ 이고, 메시지가 $1$ 이면 $c=1\oplus k$ 이므로 $c=0$ 일 확률이 $P(k=1)=1/2$ 이다. 메시지가 무엇이든 $c$ 의 분포가 같으므로, $c$ 를 보아도 메시지가 무엇이었는지에 대한 판단이 바뀌지 않는다. 받는 사람은 $c\oplus k=m$ 으로 메시지를 되찾는다.

같은 키를 두 번 쓰면 이 성질이 깨진다. 메시지 $m\_1,m\_2$ 를 같은 $k$ 로 보내면 도청자가 $c\_1\oplus c\_2=m\_1\oplus m\_2$ 를 계산해 두 메시지가 같은지 다른지 안다.

# 정의

## 암호화 방식

키의 집합 $\mathcal K$, 평문의 집합 $\mathcal M$, 암호문의 집합 $\mathcal C$ 가 유한하다고 하자. **암호화 방식(encryption scheme)** 은 두 함수의 쌍이다.

$$
\mathrm{Enc}\colon\mathcal K\times\mathcal M\to\mathcal C,\qquad \mathrm{Dec}\colon\mathcal K\times\mathcal C\to\mathcal M
$$

모든 $k,m$ 에서 $\mathrm{Dec}\_k(\mathrm{Enc}\_k(m))=m$ 이어야 한다. 키는 $\mathcal K$ 에서 균등하게, 평문과 독립으로 뽑는다. 평문은 어떤 분포를 따르는 [확률변수](random-variables.md) $M$ 이고, 암호문 $C=\mathrm{Enc}\_K(M)$ 도 확률변수다. 확률과 조건부 확률은 [유한 확률 공간](probability.md)의 정의를 쓴다.

직관 절의 한 비트 방식은 $\mathcal K=\mathcal M=\mathcal C=\lbrace 0,1\rbrace$, $\mathrm{Enc}\_k(m)=m\oplus k$, $\mathrm{Dec}\_k(c)=c\oplus k$ 다.

## 완전 비밀성

평문의 모든 분포와, $P(C=c)\gt 0$ 인 모든 $c$ 와, 모든 $m\in\mathcal M$ 에서

$$
P(M=m\mid C=c)=P(M=m)
$$

이면 암호화 방식이 **완전 비밀성** 을 가진다고 한다.[^1] 왼쪽은 암호문을 본 뒤의 평문 확률이고 오른쪽은 보기 전의 확률이다.

한 비트 방식에서 평문이 $P(M=0)=0.9$ 를 따른다고 하자. 직관 절에서 본 대로 $P(C=0\mid M=0)=P(C=0\mid M=1)=1/2$ 이므로 $P(C=0)=1/2$ 이고, 다음이 나온다.

$$
P(M=0\mid C=0)=\frac{P(C=0\mid M=0)\thinspace P(M=0)}{P(C=0)}=\frac{(1/2)(0.9)}{1/2}=0.9
$$

## 일회용 패드

$n$ 비트 문자열 전체를 $\lbrace 0,1\rbrace^n$ 이라 하자. $\mathcal K=\mathcal M=\mathcal C=\lbrace 0,1\rbrace^n$ 에서

$$
\mathrm{Enc}\_k(m)=m\oplus k,\qquad \mathrm{Dec}\_k(c)=c\oplus k
$$

로 정한 방식을 **일회용 패드(one-time pad)** 라 한다.[^1] $\oplus$ 는 자리마다 배타적 논리합을 취한다. $n=1$ 이 직관 절의 한 비트 방식이다. $n=3$ 에서 $m=101$, $k=110$ 이면 $c=011$ 이고 $c\oplus k=101$ 로 평문이 돌아온다.

# 성질

## 암호문 분포에 의한 판정

암호화 방식이 완전 비밀성을 가지는 것은 다음과 동치다.[^1]

$$
\forall m\_1,m\_2\in\mathcal M,\thinspace\forall c\in\mathcal C:\quad P\_K\lbrack\mathrm{Enc}\_K(m\_1)=c\rbrack=P\_K\lbrack\mathrm{Enc}\_K(m\_2)=c\rbrack
$$

여기서 $P\_K$ 는 키만 무작위로 보는 확률이다. 말로 하면 암호문의 분포가 평문에 의존하지 않는다는 것이다.

키가 평문과 독립이므로 $P(C=c\mid M=m)=P\_K\lbrack\mathrm{Enc}\_K(m)=c\rbrack$ 다. 오른쪽 조건이 성립하면 이 값이 $m$ 과 무관한 수 $p\_c$ 이고, 전확률로 $P(C=c)=\sum\_m p\_c\thinspace P(M=m)=p\_c$ 다. [Bayes 정리](bayes.md)로 다음을 얻는다.

$$
P(M=m\mid C=c)=\frac{P(C=c\mid M=m)\thinspace P(M=m)}{P(C=c)}=\frac{p\_c\thinspace P(M=m)}{p\_c}=P(M=m)
$$

거꾸로 완전 비밀성이 있으면 평문을 $\mathcal M$ 위의 [균등분포](uniform-distribution.md)로 잡는다. 모든 $m$ 에서 $P(M=m)\gt 0$ 이고, 위 Bayes 식의 양쪽이 같다는 조건에서 $P(C=c\mid M=m)=P(C=c)$ 가 나온다. 오른쪽이 $m$ 과 무관하므로 오른쪽 조건이 성립한다. $P(C=c)=0$ 인 $c$ 에서는 양쪽 확률이 모두 $0$ 이다.

## 일회용 패드의 완전 비밀성

일회용 패드는 완전 비밀성을 가진다.[^1] 평문 $m$ 과 암호문 $c$ 를 고정하면 $m\oplus k=c$ 인 키는 $k=m\oplus c$ 하나뿐이므로 다음이 성립한다.

$$
P\_K\lbrack\mathrm{Enc}\_K(m)=c\rbrack=P\_K\lbrack K=m\oplus c\rbrack=2^{-n}
$$

이 값이 $m$ 에 의존하지 않으므로 앞 절의 판정이 성립한다.

## 키는 평문보다 적을 수 없다

완전 비밀성을 가지는 방식은 $\lvert\mathcal K\rvert\ge\lvert\mathcal M\rvert$ 를 만족한다.[^1]

평문 하나 $m\_1$ 과 키 하나 $k\_1$ 을 잡고 $c=\mathrm{Enc}\_{k\_1}(m\_1)$ 로 둔다. $P\_K\lbrack\mathrm{Enc}\_K(m\_1)=c\rbrack\gt 0$ 이므로 판정 조건에서 모든 평문 $m$ 에 대해 $P\_K\lbrack\mathrm{Enc}\_K(m)=c\rbrack\gt 0$ 이다. 그래서 평문 $m$ 마다 $\mathrm{Enc}\_{k\_m}(m)=c$ 인 키 $k\_m$ 이 있다. 이 키로 $c$ 를 복호하면 $\mathrm{Dec}\_{k\_m}(c)=m$ 이므로, 서로 다른 평문에는 서로 다른 키가 대응한다. 따라서 키가 평문 이상으로 많다.

$n$ 비트 메시지를 이 방식으로 보내려면 키가 $2^n$ 개 이상이어야 하고, 균등한 키를 적으려면 $n$ 비트가 든다. 일회용 패드는 이 한계에 정확히 닿는다.

## 키의 재사용

같은 키를 두 번 쓰는 것은 키가 두 배 긴 평문 $(m\_1,m\_2)$ 를 $n$ 비트 키로 보내는 것과 같다. 평문이 $2^{2n}$ 개이고 키가 $2^n$ 개이므로 앞 절에 따라 완전 비밀성이 있을 수 없고, 직관 절의 $c\_1\oplus c\_2=m\_1\oplus m\_2$ 가 그 실패다.

# 활용

- 계산적 안전성으로의 완화. 키 길이의 하한을 피하려면 정의를 약하게 해야 한다. 다항시간 도청자에게만 확률 차가 무시할 만하면 된다고 바꾼 것이 [의미론적 안전성](semantic-security.md)이고, 짧은 키를 일회용 패드로 쓸 만큼 늘리는 도구가 유사난수 생성기다.
- [비밀 분산](secret-sharing.md). 문턱보다 적은 조각의 분포가 비밀과 무관하다는 비밀 분산의 완전 비밀성은 같은 꼴의 정의이고, 조각의 값이 비밀의 값 이상으로 많아야 한다는 하한도 위의 키 하한과 같은 논법으로 나온다.
- [양자 키 분배](quantum-key-distribution.md). 두 사람이 나눠 가진 키를 일회용 패드로 쓰면, 안전성이 계산 난이도 가정에 기대지 않는다.

[^1]: Leo Reyzin, *Information-Theoretic Encryption: Perfect Secrecy and the One-Time Pad*, Boston University CS 538 강의 노트, https://www.cs.bu.edu/~reyzin/teaching/cryptonotes/notes-1.pdf. 완전 비밀성과 암호문 분포에 의한 정의의 동치, 일회용 패드의 완전 비밀성, 키 집합이 평문 집합보다 작을 수 없다는 정리, 키를 다시 쓰면 안 되는 이유를 다룬다.

# 연관 문서

## 선수지식

- [유한 확률 공간](probability.md)
- [암호 개관](cryptography-overview.md)

## 더 알아보기

- [유사난수 생성기](pseudorandom-generators.md)

#cryptography #probability #information_theory
