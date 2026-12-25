# Hill 암호

# 개요

**Hill 암호(Hill cipher)** 는 평문을 $n$ 글자씩 끊어 법 $26$ 의 수 벡터로 보고, 가역인 $n\times n$ 열쇠 행렬을 곱해 암호문 벡터를 만드는 암호다[^1]. [Vigenère 암호](vigenere-cipher.md)는 글자를 하나씩 밀기 때문에 같은 자리의 글자끼리는 평문의 빈도가 그대로 남는다. Hill 암호는 한 묶음 안의 글자를 행렬로 섞으므로 평문 글자 하나를 바꾸면 그 묶음의 암호문 글자가 모두 바뀐다. 대신 암호가 완전히 선형이어서, 평문과 암호문의 짝 몇 개를 알면 연립 일차방정식 하나로 열쇠가 나온다[^1].

# 직관

글자 `a`, …, `z` 를 $0,\dots,25$ 로 두고 열쇠 행렬을 다음으로 잡는다.

$$
K=\begin{pmatrix}3&3\cr 2&5\end{pmatrix}
$$

평문 `help` 를 두 글자씩 `he`, `lp` 로 끊으면 벡터 $(7,4)$ 와 $(11,15)$ 다. 첫 벡터에 $K$ 를 곱하면 $(3\cdot 7+3\cdot 4,\thinspace 2\cdot 7+5\cdot 4)=(33,34)$ 이고 $26$ 으로 나눈 나머지는 $(7,8)$, 곧 `hi` 다. 둘째 벡터는 $(78,97)\equiv(0,19)$, 곧 `at` 이라 암호문은 `hiat` 다.

평문의 두 `e`, `l`, `p` 가 모두 다른 글자로 갔고, 둘째 묶음의 `l` 을 `m` 으로 바꾸면 암호문 `at` 의 두 글자가 함께 바뀐다. 한 글자의 빈도가 한 글자로 옮겨 가지 않는다.

# 정의

평문 묶음 $p\in(\mathbb Z/26\mathbb Z)^n$ 과 열쇠 행렬 $K$ 에 대해 **Hill 암호** 의 암호문 묶음은 $c\equiv Kp\pmod{26}$ 이고, 복호는 $p\equiv K^{-1}c\pmod{26}$ 이다[^1]. 복호가 되려면 $K$ 가 법 $26$ 에서 가역이어야 하고, 이것은 [행렬식](determinants.md) $\det K$ 가 법 $26$ 에서 역원을 갖는 것, 곧 $\det K$ 가 $2$ 로도 $13$ 으로도 나누어떨어지지 않는 것과 같다[^1]. 이때 역행렬은 수반행렬에 [정수의 합동](modular-arithmetic.md)에서의 역원 $(\det K)^{-1}$ 을 곱한 것이다.

직관 절의 $K$ 는 $\det K=15-6=9$ 이고 $9\cdot 3=27\equiv 1$ 이므로 $(\det K)^{-1}=3$ 이다. 역행렬은 다음과 같다.

$$
K^{-1}\equiv 3\begin{pmatrix}5&-3\cr -2&3\end{pmatrix}\equiv\begin{pmatrix}15&17\cr 20&9\end{pmatrix}\pmod{26}
$$

`hi` 의 $(7,8)$ 에 곱하면 다음과 같이 `he` 가 돌아온다.

$$
(15\cdot 7+17\cdot 8,\thinspace 20\cdot 7+9\cdot 8)=(241,212)\equiv(7,4)
$$

세 글자씩 묶는 예로 열쇠 행렬의 행을 글자로 `gyb`, `nqk`, `urp` 라 적은 것이 있다. 이 행렬의 행렬식은 법 $26$ 에서 $25$ 이고, 평문 `act` 는 `poh` 로, `cat` 은 `fin` 으로 간다[^1]. 같은 세 글자의 순서만 바꾼 두 평문이 겹치는 글자 없는 암호문이 된다.

# 성질

## 열쇠의 개수

[중국인의 나머지 정리](chinese-remainder-theorem.md)로 $\mathbb Z/26\mathbb Z$ 위의 행렬은 법 $2$ 와 법 $13$ 의 행렬의 짝과 같고, 가역인 것은 두 쪽이 모두 가역인 것이다. $2\times 2$ 가역 행렬의 수는 체 $\mathbb F\_q$ 에서 $(q^2-1)(q^2-q)$ 이므로, 법 $26$ 의 $2\times 2$ 열쇠는 다음 개수다.

$$
(2^2-1)(2^2-2)\cdot(13^2-1)(13^2-13)=6\cdot 168\cdot 156=157248
$$

열쇠를 모두 시험하는 데에는 충분히 작은 수다.

## 알려진 평문 공격

평문 묶음 $p\_1,\dots,p\_n$ 과 그 암호문 $c\_1,\dots,c\_n$ 을 알고, $p\_i$ 를 열로 모은 행렬 $P$ 가 가역이면 $C=KP$ 에서 $K=CP^{-1}$ 이다[^1]. $P$ 가 가역이 아니면 짝을 더 모은다[^1].

직관 절에서 `he`→`hi`, `lp`→`at` 을 알면 다음 두 행렬을 얻는다.

$$
P=\begin{pmatrix}7&11\cr 4&15\end{pmatrix},\qquad C=\begin{pmatrix}7&0\cr 8&19\end{pmatrix}
$$

$\det P=105-44=61\equiv 9$ 라서 $P$ 가 가역이고, 역행렬은 다음과 같다.

$$
P^{-1}\equiv 3\begin{pmatrix}15&-11\cr -4&7\end{pmatrix}\equiv\begin{pmatrix}19&19\cr 14&21\end{pmatrix}\pmod{26}
$$

$CP^{-1}$ 을 계산하면 열쇠 $K$ 가 그대로 나온다.

## 남는 빈도

글자 하나의 빈도는 섞이지만, 같은 $n$ 글자 묶음은 언제나 같은 암호문 묶음이 된다. 그래서 $n=2$ 이면 영어에서 흔한 두 글자 묶음의 빈도가 암호문 묶음의 빈도로 옮겨 간다. 곧 Hill 암호는 $n$ 글자 묶음 $26^n$ 가지를 기호로 본 단표식 치환이다.

# 활용

- 선형 암호의 약점을 보이는 예. 확산을 얻으려고 선형 사상을 쓰면 알려진 평문 몇 개로 열쇠가 풀리므로, 현대 블록 암호는 선형 층과 비선형 치환 층을 번갈아 둔다.
- 법 $n$ 의 선형대수 연습. 체가 아닌 환 $\mathbb Z/26\mathbb Z$ 에서 역행렬이 있을 조건과 계산을 다룬다.

[^1]: Wikipedia, "Hill cipher", https://en.wikipedia.org/wiki/Hill_cipher

# 연관 문서

## 선수지식

- [정수의 합동](modular-arithmetic.md)
- [행렬식](determinants.md)

## 더 알아보기

아직 연결한 문서가 없다.

#cryptography #linear_algebra #number_theory
