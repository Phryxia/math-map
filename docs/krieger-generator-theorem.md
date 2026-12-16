# Krieger 생성자 정리

# 개요

**Krieger 생성자 정리(Krieger generator theorem)** 는 측도보존변환의 궤도를 몇 글자짜리 알파벳으로 받아 적으면 정보를 잃지 않는지를 엔트로피로 정하는 정리다. 공정한 네 면 주사위의 기록은 걸음마다 $\log 4$ 의 정보를 내므로, 걸음마다 한 글자씩 두 글자 알파벳으로 받아 적으면 반드시 정보를 잃는다. 이 정리는 엔트로피가 $\log k$ 보다 작으면 $k$ 글자로 정보 손실 없이 받아 적는 방법이 있다는 것을 보인다.

# 직관

변환 $T$ 의 점 $x$ 를 알파벳 $\lbrace 1,\dots,k\rbrace$ 의 글자로 바꾸는 규칙 하나를 정하고, $x, Tx, T^2x,\dots$ 와 $T^{-1}x,\dots$ 에 차례로 적용해 글자열을 얻는다. 글자열에서 $x$ 가 다시 정해지면 이 규칙으로 받아 적어도 잃는 것이 없다.

[Bernoulli 이동](bernoulli-shift.md) 문서의 네 면 주사위에서 눈 자체를 적으면 네 글자로 충분하다. 두 글자로 받아 적으면 $n$ 걸음의 글자열은 $2^n$ 가지뿐인데 주사위 기록은 $4^n$ 가지라서 $x$ 를 다시 정할 수 없다. 글자 수 $k$ 는 적어도 $e^{h}$ 이상이어야 한다.

거꾸로 엔트로피가 $\log k$ 보다 작기만 하면 $k$ 글자로 충분하다는 것이 이 정리다. 엔트로피가 $\log 2$ 보다 작은 변환은 동전 기록처럼 $0$ 과 $1$ 만으로 받아 적을 수 있다.

# 정의

확률공간 $(X,\mathcal B,\mu)$ 의 가역 측도보존변환 $T$ 와 유한 가측분할 $\mathcal P=\lbrace P_1,\dots,P_k\rbrace$ 를 둔다. $T^n\mathcal P$ ($n\in\mathbb Z$) 들이 생성하는 $\sigma$-대수가 영집합을 빼고 $\mathcal B$ 와 같으면 $\mathcal P$ 를 $T$ 의 **생성분할(generating partition)** 또는 **생성자(generator)** 라 한다.

직관 절의 받아 적기 규칙이 분할이다. $x\in P_i$ 이면 글자 $i$ 를 적는다. 생성자라는 것은 거의 모든 점에서 글자열이 $x$ 를 정한다는 뜻이다. 네 면 주사위에서 $x_0$ 의 값으로 가른 네 조각이 생성자다.

# 성질

## 필요조건

$T$ 가 $k$ 조각 생성자 $\mathcal P$ 를 가지면 $h(T)\le\log k$ 다.

[Kolmogorov–Sinai 엔트로피](kolmogorov-sinai-entropy.md) 문서의 생성분할 정리로 $h(T)=h(T,\mathcal P)$ 이고, $h(T,\mathcal P)\le H(\mathcal P)\le\log k$ 이다.

## Krieger 정리

$T$ 가 에르고딕이고 $h(T)\lt\log k$ 이면 $T$ 는 $k$ 조각 생성자를 갖는다[^1].

증명은 [Rokhlin 보조정리](rokhlin-lemma.md)로 나머지가 작은 높은 탑을 세우는 데서 시작한다. 탑의 한 기둥을 따라 올라가는 $n$ 걸음의 궤도 조각은 Shannon–McMillan–Breiman 정리(Shannon–McMillan–Breiman theorem)에 따라 대부분 $e^{n(h+\varepsilon)}$ 가지 이름 가운데 하나다. $h\lt\log k$ 이므로 이 수는 길이 $n$ 의 $k$ 글자 낱말 $k^n$ 개보다 훨씬 적어, 각 이름에 서로 다른 낱말을 배정할 수 있다. 탑을 점점 높이며 이 배정을 고쳐 나간 극한이 생성자가 된다.

## 엔트로피 0 인 변환

엔트로피가 $0$ 인 에르고딕 변환은 두 조각 생성자를 갖는다. 무리수 회전, [오도미터](odometer.md), [구간 교환 변환](interval-exchange-transformations.md)이 모두 동전 기록과 같은 $0$ 과 $1$ 의 열로 받아 적을 수 있다. 그 열은 공정한 동전 기록과 달리 앞부분이 뒷부분을 거의 정한다.

# 활용

- 기호 동역학으로 옮기기. $k$ 조각 생성자는 $T$ 를 $\lbrace 1,\dots,k\rbrace^{\mathbb Z}$ 위의 이동에 불변인 측도로 옮긴다. 엔트로피가 유한한 에르고딕 변환은 모두 유한 알파벳 위의 정상 과정으로 실현할 수 있다.
- 부호화. 정상 정보원을 더 작은 알파벳으로 손실 없이 다시 쓰는 문제에서, 엔트로피가 그 알파벳 크기의 로그보다 작으면 길이를 바꾸지 않는 부호가 있다는 것을 이 정리가 준다. [무손실 부호화 정리](source-coding.md)의 압축 한계와 같은 수가 기준이다.

[^1]: W. Krieger, "On entropy and generators of measure-preserving transformations", Trans. Amer. Math. Soc. 149 (1970), 453–464.

# 연관 문서

## 선수지식

- [Rokhlin 보조정리](rokhlin-lemma.md)
- [Kolmogorov–Sinai 엔트로피](kolmogorov-sinai-entropy.md)

## 더 알아보기

아직 연결한 문서가 없다.

#measure_theory #information_theory #probability
