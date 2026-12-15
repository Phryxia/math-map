# Gray 부호

# 개요

**Gray 부호(Gray code)** 는 $0$ 부터 $2^n-1$ 까지의 수를 이웃한 두 수가 한 비트만 다르도록 $n$ 비트 문자열에 대응시킨 목록이다. 회전하는 원판의 각도를 세 비트로 읽을 때 보통 이진법을 쓰면 $011$ 에서 $100$ 으로 넘어가는 순간 세 비트가 동시에 바뀌어야 하고, 센서가 조금씩 어긋나면 $111$ 이나 $000$ 같은 엉뚱한 값을 읽는다. Gray 부호로 각도를 적으면 한 칸을 넘어갈 때 한 비트만 바뀌므로 경계에서 읽은 값이 두 이웃 값 가운데 하나다.

# 직관

[초입방체 그래프](hypercube-graphs.md) 문서는 세 비트 문자열을 000, 001, 011, 010, 110, 111, 101, 100 순서로 늘어놓는다. 이웃한 두 문자열이 한 비트만 다르고, 마지막 $100$ 과 처음 $000$ 도 한 비트만 다르다. 이 목록의 $k$ 번째 $(k=0,\dots,7)$ 문자열을 $k$ 의 부호로 쓴다.

목록에서 $k$ 번째 문자열을 찾으려면 목록 전체를 만들 필요가 없다. $k=5$ 는 이진법으로 $101$ 이고, 목록에서 $0$ 부터 세어 $5$ 번째 문자열은 $111$ 이다. $101$ 을 한 칸 오른쪽으로 민 $010$ 과 비트마다 배타적 논리합을 취하면 $111$ 이 나온다. 다른 $k$ 에서도 같은 계산이 목록과 맞는다.

# 정의

$k$ 의 이진 표기를 $b_{n-1}\cdots b_1b_0$ 이라 하고 $b_n=0$ 으로 둔다. $0\le i\le n-1$ 마다 다음 비트 $g_i$ 를 정하고, 비트열 $g_{n-1}\cdots g_0$ 을 $k$ 의 **반사 Gray 부호(reflected Gray code)** 라 한다.

$$
g_i=b_i\oplus b_{i+1}
$$

$\oplus$ 는 $2$ 를 법으로 한 덧셈이다. 정수의 비트 연산으로는 $g=k\oplus(k\gg 1)$ 이다. 직관 절의 $k=5$ 가 $101\oplus 010=111$ 이다.

더 일반적으로, $\lbrace 0,1\rbrace^n$ 의 원소 $2^n$ 개를 이웃한 두 원소가 한 좌표만 다르게 늘어놓은 목록을 $n$ 비트 **Gray 부호** 라 한다. 마지막과 처음도 한 좌표만 다르면 순환 Gray 부호(cyclic Gray code)라 한다. 순환 Gray 부호는 초입방체 그래프 $Q_n$ 의 [Hamilton 순환](hamiltonian-cycles.md)과 같다.

# 성질

## 반사 구성

$n$ 비트 반사 Gray 부호의 목록은 $n-1$ 비트 목록 앞에 $0$ 을 둔 것 다음에, 같은 목록을 거꾸로 하여 앞에 $1$ 을 둔 것을 이어 쓴 것이다. 정의의 식이 이 구성과 같다는 것은 $n$ 에 대한 귀납법으로 증명된다. 뒤 절반의 $k$ 는 $b_{n-1}=1$ 이므로 $g_{n-1}=1$ 이고, 나머지 비트는 $2^n-1-k$ 의 부호와 같다.

## 복호

부호 $g$ 에서 $k$ 를 되찾을 때는 높은 비트부터 배타적 논리합을 누적해 다음 값을 구한다.

$$
b_i=g_i\oplus g_{i+1}\oplus\cdots\oplus g_{n-1}
$$

```javascript
function grayEncode(k) {
  return k ^ (k >> 1)
}

function grayDecode(g) {
  let k = 0
  for (; g > 0; g >>= 1) k ^= g
  return k
}
```

## 바뀌는 비트의 위치

$k-1$ 의 부호에서 $k$ 의 부호로 갈 때 바뀌는 비트의 번호는 $k$ 를 나누는 $2$ 의 최고 거듭제곱의 지수다. $n=3$ 에서 바뀌는 비트 번호는 $0,1,0,2,0,1,0$ 이다. 그래서 비트 $i$ 는 목록 전체에서 $2^{n-1-i}$ 번 바뀌고, 가장 낮은 비트가 절반의 단계에서 바뀐다. 모든 비트가 거의 같은 횟수로 바뀌도록 만든 순환 Gray 부호를 균형 Gray 부호(balanced Gray code)라 하며 모든 $n$ 에서 존재한다[^1].

## 다른 조합 대상의 Gray 부호

한 번에 작은 변화 하나로 모든 대상을 지나는 목록을 같은 이름으로 부른다. 크기 $k$ 인 부분집합은 원소 하나를 빼고 하나를 넣는 변화로, 순열은 이웃한 두 위치를 맞바꾸는 변화로 모두 지날 수 있다. 순열의 목록은 Steinhaus–Johnson–Trotter 알고리즘(Steinhaus–Johnson–Trotter algorithm)이 만든다[^2].

# 활용

- 회전 부호기. 원판의 각도를 순환 Gray 부호로 새기면 경계에서 읽은 값의 오차가 한 칸 이하다.
- [영구식](permanent.md)의 Ryser 공식. 열 부분집합 $S$ 를 Gray 부호 순서로 지나면 $S$ 가 열 하나만 바뀌므로 행의 합 $n$ 개를 $O(n)$ 번에 갱신하고, 전체 계산이 $O(n2^n)$ 번이다. [Clifford–Clifford 알고리즘](clifford-clifford-algorithm.md)이 같은 갱신을 쓴다.
- [Walsh–Hadamard 변환](walsh-hadamard-transform.md). 부호가 바뀌는 횟수가 $s$ 인 행의 번호가 $s$ 의 Gray 부호를 비트 순서를 뒤집어 읽은 수다.
- Karnaugh 도표. 논리 함수의 진리표를 Gray 부호 순서로 늘어놓으면 이웃한 칸이 변수 하나만 다르고, 이웃한 칸을 묶어 식을 줄인다.

[^1]: G. S. Bhat, C. D. Savage, "Balanced Gray codes", *Electronic Journal of Combinatorics* 3 (1996), R25.
[^2]: D. E. Knuth, *The Art of Computer Programming*, Vol. 4A, Addison-Wesley, 2011, 7.2.1.1 절과 7.2.1.2 절.

# 연관 문서

## 선수지식

- [초입방체 그래프](hypercube-graphs.md)

## 더 알아보기

아직 연결한 문서가 없다.

#combinatorics #computation #graph_theory
